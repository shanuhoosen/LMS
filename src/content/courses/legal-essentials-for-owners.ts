import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (checked November 2026; the lead should have these professionally reviewed)
 * 1. ECTA (Act 25 of 2002) s13: ordinary electronic signatures are generally valid where parties
 *    agree to contract electronically; an advanced electronic signature (from an accredited
 *    provider) is required where a law requires a signature without specifying the type, or where
 *    parties agree on one; practitioners advise advanced signatures or wet ink for documents like
 *    suretyships. Source: https://helpx.adobe.com/legal/esignatures/regulations/south-africa.html
 *    Verified (secondary). ECTA s4(4) exclusions (agreements to sell immovable property, wills)
 *    UNVERIFIED against official text: stated in general terms only.
 * 2. POPIA: head of a private body is the Information Officer by default, may delegate; Information
 *    Officers must be registered with the Information Regulator (free; eServices portal).
 *    Source: https://inforegulator.org.za/faq/ ; https://inforegulator.org.za/wp-content/uploads/2025/07/Guidance_Note_on_Information_Officers_.pdf
 *    Verified.
 * 3. POPIA s22 security compromises: notify the Regulator and affected data subjects as soon as
 *    reasonably possible; since April 2025 notifications to the Regulator must be made through the
 *    eServices portal. Source: https://inforegulator.org.za/2025/08/19/fact-sheet-handling-of-security-compromises/
 *    Verified.
 * 4. POPIA s69 direct marketing by electronic communication: needs consent, except existing customers
 *    (details obtained in the context of a sale, similar products, opt-out offered at collection and
 *    on every message); one approach allowed to ask a non-customer for consent; Form 4; every message
 *    must identify the sender and give an opt-out. The Regulator's Guidance Note (Dec 2024) treats
 *    phone calls as electronic communication (disputed by some commentators).
 *    Source: https://www.cliffedekkerhofmeyr.com (direct marketing alert, 29 January 2025);
 *    https://www.dlapiper.com/insights/publications/2025/01/data-protection-guidance-note-on-direct-marketing
 *    Verified (law firm summaries of the Guidance Note).
 * 5. POPIA eight conditions for lawful processing (s4). Stable statutory structure. Verified via
 *    inforegulator.org.za knowledge base (condition 7 security safeguards page).
 * 6. CPA (Act 68 of 2008): s16 cooling-off of five business days for direct marketing sales;
 *    s56 six-month implied warranty: repair, replace or refund for defective goods; s20 return of
 *    unsuitable goods within 10 business days; CPA does not protect juristic persons with asset value
 *    or annual turnover of R2 million or more (GN 294, Gazette 34181, 1 April 2011).
 *    Source: https://www.gov.za/sites/default/files/gcis_document/201409/34181gon294.pdf ;
 *    https://www.michalsons.com/blog/sale-of-goods-under-the-cpa/31660 . Verified (s20 time limits
 *    from secondary sources).
 * 7. NCA: since 11 November 2016 the registration threshold is nil, so credit providers must register
 *    with the NCR regardless of size (determination of 11 May 2016). Source:
 *    https://www.gov.za/documents/national-credit-act-determination-threshold-credit-provider-registration-11-may-2016-0000
 *    Verified. Treatment of incidental credit (late payment charges on accounts meant to be paid in
 *    full) taught qualitatively; detail UNVERIFIED.
 * 8. National minimum wage R30.23 per ordinary hour from 1 March 2026 (GN R.7083, Gazette 54075).
 *    Source: https://www.gov.za/news/media-statements/minister-nomakhosazana-meth-increases-statutory-national-minimum-wage-r3023
 *    Verified.
 * 9. BCEA: max 45 ordinary hours a week and 10 hours overtime a week (overtime paid at a premium:
 *    rate not stated, UNVERIFIED); annual leave 21 consecutive days per cycle (or 1 day per 17 worked);
 *    sick leave = days normally worked in six weeks per 36-month cycle (1 day per 26 worked in first
 *    six months); family responsibility leave 3 days a year for employees with more than four months'
 *    service working at least four days a week; notice: 1 week (6 months or less), 2 weeks (more than
 *    6 months up to 1 year), 4 weeks (more than 1 year), in writing; s29 written particulars on
 *    commencement. Some protections exclude employees above an earnings threshold (figure not stated).
 *    Source: https://www.gov.za/sites/default/files/gcis_document/201812/42124gon1402.pdf ;
 *    https://www.westerncape.gov.za/basic-conditions-employment-act ; https://labourguide.co.za/general/summary-bcea
 *    Verified, except the s29 list of particulars (described generally, UNVERIFIED in detail).
 * 10. LRA/CCMA: unfair dismissal referral within 30 days of dismissal; EEA unfair discrimination
 *    referral within six months. Source: https://labourguide.co.za/misconduct/steps-for-referring-disputes-at-the-ccma
 *    Verified (secondary).
 * 11. Trade marks registered with CIPC; registration renewable every 10 years. Source:
 *    https://www.gov.za/services/services-organisations/intellectual-property/register-trade-mark
 *    Verified.
 * 12. Copyright arises automatically (no registration, except films); employer owns works made by an
 *    employee in the course of employment under a contract of service; otherwise the author owns
 *    unless agreed otherwise. Source: https://gpg-pdf.chambers.com/Trade-Marks-and-Copyright-2026/502/ ;
 *    https://lawfulliving.co.za/ip-made-simple/text/copyright--ownership-of-copyright.html . Verified
 *    (secondary). Legal requirement that an assignment be in writing UNVERIFIED: taught as best practice.
 * 13. Not stated deliberately (could not verify): POPIA fine amounts, overtime multiplier, BCEA earnings
 *    threshold, prescription periods, NCR registration fees.
 *
 * Running case: Bright Spark Electrical & Solar (Pty) Ltd, a fictional Gqeberha installer of home
 *   solar and backup power. Owner and sole director: Ayesha Davids. Six employees (four installers,
 *   one administrator, one salesperson).
 *   Turnover R4.8 million = 40 residential installs x R95 000 average (R3.8 million)
 *   + R1.0 million commercial maintenance contracts.
 *   Typical install R95 000: 50% deposit R47 500, balance R47 500 on completion.
 *   Proposed instalment plan: balance paid as 6 x R8 500 = R51 000 (R3 500 finance charge) -> credit.
 *   Customer database: 1 300 records = 900 past customers + 400 enquiries who never bought.
 *   Stolen laptop held 840 customer records.
 *   Logo designed by a freelancer for R6 000.
 */

const course: CourseContent = {
  slug: "legal-essentials-for-owners",
  description: `Most small business owners only think about the law when something has already gone wrong: a customer refuses to pay, an employee refers a dispute to the CCMA, a laptop full of customer details is stolen, or a competitor starts using a name very like yours. By then, the cheapest options have usually gone. A few hours spent understanding the basics, and a few simple habits, prevent most of these problems or make them far easier to resolve.

**Legal Essentials for Owners** covers the laws that touch almost every South African small business. You will learn what makes a contract binding, which clauses matter most, and how to sign electronically with confidence. You will learn what POPIA requires of a small business, including the Information Officer, direct marketing consent and what to do after a data breach. You will cover the Consumer Protection Act essentials, when the National Credit Act applies if you let customers pay over time, the employment basics every employer must get right, and how to protect your brand, your content and your confidential information.

We follow one fictional business throughout: Bright Spark Electrical & Solar, a Gqeberha installer of home solar and backup power with six employees. Each module puts its owner in a real dilemma and shows you the reasoning behind the better choice. This is general education, not legal advice. The aim is to help you recognise legal risk early, put sensible basics in place, and know when to call an attorney.`,
  outcomes: [
    "Explain what makes a contract binding in South Africa and identify the key clauses every small business contract and set of terms and conditions should include",
    "Sign and accept contracts electronically with an understanding of when an ordinary electronic signature is enough",
    "Apply POPIA's core requirements in a small business: lawful processing, the Information Officer, direct marketing consent and security breach notification",
    "Apply the Consumer Protection Act essentials on returns, warranties, cooling-off and plain language, and recognise when the National Credit Act applies",
    "Meet the basic employment obligations under the BCEA and follow a fair process before dismissing an employee",
    "Protect your business's trade marks, copyright and confidential information",
  ],
  audience: [
    "Owners of small and micro businesses who sell to consumers or other businesses",
    "Founders who are about to employ their first staff or sign their first significant contracts",
    "Side-hustlers growing into a business who want to put sensible legal basics in place",
    "Managers in small firms who handle customer data, contracts or staff matters",
  ],
  modules: [
    //  MODULE 1
    {
      id: "m1-contracts",
      title: "Contracts That Protect You",
      summary:
        "What makes an agreement legally binding, the clauses that matter most, getting things in writing, terms and conditions, and signing electronically.",
      lessons: [
        {
          id: "m1-what-makes-a-contract",
          title: "What makes a contract binding",
          minutes: 12,
          blocks: [
            {
              type: "callout",
              variant: "warning",
              title: "General education, not legal advice",
              md: `This course explains how South African law generally applies to small businesses. It is not legal advice, and it cannot cover every exception. Laws, regulations and guidance change. For any decision with real consequences, such as a significant contract, a dismissal, a data breach or a dispute, consult an attorney (or, for employment matters, a labour law specialist). Where we quote a figure or rule, we say it was correct at the time of writing (2026) and tell you where to check.`,
            },
            {
              type: "text",
              md: `A contract is an agreement the law will enforce. In South Africa, most contracts do **not** need to be in writing or signed to be binding. A verbal agreement to install a solar system for R95 000 is a contract. So is an exchange of WhatsApp messages in which a customer accepts your quote. The problem with verbal and informal agreements is not that they are invalid; it is that they are hard to prove and easy to misremember.

For an agreement to be a valid contract, South African law generally requires:

- **Agreement (consensus).** The parties must genuinely agree on the essential terms, usually through an offer and an acceptance. A quote is typically an offer; the customer's signed acceptance or deposit is acceptance.
- **Capacity.** Each party must be legally able to contract. Minors generally need assistance, and a person signing for a company must have authority to do so.
- **Legality.** The agreement must not be illegal or against public policy.
- **Possibility.** It must be possible to perform when the contract is made.
- **Certainty.** The terms must be clear enough to enforce.
- **Formalities, where the law requires them.** A few types of contract must be in writing and signed to be valid, for example an agreement to sell land and a suretyship. Some statutes also require written documents, such as certain credit agreements.

If one party fails to do what was agreed, that is a **breach of contract**. The other party may be able to claim performance (insist the work is done), cancel if the breach is serious, and claim damages for the loss it caused.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Bright Spark Electrical & Solar",
              md: `Throughout this course we follow **Ayesha Davids**, a qualified electrician who founded **Bright Spark Electrical & Solar (Pty) Ltd** in Gqeberha. She is the sole director and shareholder and employs six people: four installers, an administrator and a salesperson.

Last year Bright Spark turned over **R4.8 million**: about **40 residential solar and backup installations** at an average of **R95 000** each (R3.8 million), plus **R1.0 million** from maintenance contracts with small businesses. Ayesha's standard terms ask for a **50% deposit** (R47 500 on a typical job) and the balance on completion. Until recently, most of her agreements were made over WhatsApp and phone calls. That is about to cause trouble.`,
            },
            {
              type: "scenario",
              title: "The WhatsApp deal",
              situation: `A customer, Mr Pillay, accepted Bright Spark's quote for an R95 000 installation by WhatsApp ("Looks good, let's go ahead") and paid the R47 500 deposit. After installation he refuses to pay the balance, saying they agreed verbally that the price included a second battery, which Bright Spark did not install. There is no signed document.`,
              question: "What is the best assessment of Bright Spark's position?",
              options: [
                {
                  text: "There is no contract, because nothing was signed, so Bright Spark cannot claim the balance.",
                  quality: "poor",
                  feedback: "A contract for an installation like this does not need a signature to be valid. Mr Pillay's WhatsApp acceptance and deposit are strong evidence that an agreement exists. The dispute is about its terms, not its existence.",
                },
                {
                  text: "There is a contract, and the written quote plus the WhatsApp acceptance are good evidence of its terms. The dispute about the second battery comes down to evidence, which is why written, detailed quotes matter.",
                  quality: "best",
                  feedback: "Correct. The quote he accepted in writing is Bright Spark's best evidence of what was agreed. If the quote clearly lists one battery, Mr Pillay will struggle to prove a verbal addition. The lesson for Ayesha: every change to the scope should be confirmed in writing before work starts.",
                },
                {
                  text: "Bright Spark should remove the installed system immediately, since it is still the owner.",
                  quality: "poor",
                  feedback: "Self-help like removing equipment from a customer's home without agreement or a court order can expose Bright Spark to legal claims of its own. Disputes should be resolved through negotiation, mediation or the courts.",
                },
                {
                  text: "Bright Spark should simply install a second battery to keep the peace, since the customer is always right.",
                  quality: "ok",
                  feedback: "Sometimes a commercial concession is worth it, but giving away a battery worth thousands of rand because of an unsupported claim sets a costly precedent. Check the evidence first, then decide whether a concession makes business sense.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Most contracts are binding without a signature or writing; the difficulty is proving the terms.",
                "A valid contract needs agreement, capacity, legality, possibility, certainty and any formalities the law requires.",
                "Some contracts, such as agreements to sell land and suretyships, must be in writing and signed.",
                "Confirm every quote, acceptance and change of scope in writing before work starts.",
              ],
            },
          ],
        },
        {
          id: "m1-key-clauses",
          title: "Key clauses and getting it in writing",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Writing a contract down does two things: it proves what was agreed, and it forces both sides to think about what happens if things go wrong. You do not need a long, legalistic document. A clear quote with good terms attached, accepted in writing, covers most small business transactions. Bigger or unusual deals deserve an attorney's review.

The clauses that matter most are the ones that answer the questions people fight about: what exactly is being delivered, for how much, by when, what happens if it is late or defective, and how to end it.`,
            },
            {
              type: "framework",
              title: "Ten clauses every small business contract should cover",
              steps: [
                { name: "Parties", description: "The correct legal names (for a company, its registered name and registration number) and who is signing with authority. Contracting in your personal name by mistake can make you personally liable." },
                { name: "Scope", description: "Exactly what will be delivered, with specifications. For Bright Spark: inverter model, number of panels, number and size of batteries, and what is excluded (for example, roof repairs)." },
                { name: "Price and payment", description: "The price, whether it includes VAT (if you are VAT registered), deposit, payment dates, and interest or charges on late payment, if any." },
                { name: "Timing", description: "Start and completion dates, and what happens if either party causes a delay." },
                { name: "Changes", description: "Any change to scope or price must be agreed in writing before the work is done. This one clause prevents many disputes." },
                { name: "Warranties and defects", description: "What you guarantee, for how long, and how defects are reported and fixed. Your terms cannot take away the customer's rights under the Consumer Protection Act." },
                { name: "Limitation of liability", description: "A reasonable cap on what you can be liable for, and exclusion of indirect losses. These clauses must be drawn to the customer's attention and cannot exclude liability for gross negligence or override consumer law." },
                { name: "Ownership and risk", description: "When ownership of goods passes (often only on full payment) and who bears the risk of damage before then." },
                { name: "Termination", description: "How either party can end the agreement, with what notice, and what is payable on termination." },
                { name: "Disputes and notices", description: "How disputes will be handled (for example, negotiation, then mediation, then court), and the addresses (including email) for formal notices." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Use a quote and acceptance process",
              md: `For routine work, a two-page system works well:

1. A detailed written quote, with your standard terms attached or clearly linked.
2. A written acceptance from the customer, by signature, e-signature or a clear email or WhatsApp reply that refers to the quote number and terms.
3. A written change order for any change of scope or price, accepted before the extra work is done.
4. A completion sign-off, confirming the work was delivered.

Ayesha adopts this process. Her administrator now sends every customer a numbered quote with Bright Spark's terms, and work only starts after a signed acceptance and the deposit.`,
            },
            {
              type: "scenario",
              title: "The commercial client's paperwork",
              situation: `A small hotel wants Bright Spark to maintain its backup power system for R8 000 a month. The hotel's manager sends a five-page contract drafted by its head office. It makes Bright Spark liable for "all losses of any kind" if the system fails, with no cap, and allows the hotel to cancel without notice. Ayesha is tempted to sign quickly because the contract is worth R96 000 a year.`,
              question: "What should she do?",
              options: [
                {
                  text: "Sign it; big clients never negotiate, and the contract is too valuable to lose.",
                  quality: "poor",
                  feedback: "Unlimited liability for \"all losses\" could include a hotel's lost bookings during an outage, far more than the contract is worth. Many larger clients do negotiate reasonable changes, especially with a supplier they want.",
                },
                {
                  text: "Refuse to sign any contract she did not draft herself.",
                  quality: "ok",
                  feedback: "Insisting on your own paper is not realistic with every client. Most of the hotel's contract may be fine. The better approach is to identify the few clauses that create unacceptable risk and negotiate those.",
                },
                {
                  text: "Ask for reasonable changes to the riskiest clauses: a liability cap (for example, a year's fees) excluding indirect losses, and a notice period for cancellation. Get an attorney to review it given the value, and check her insurance.",
                  quality: "best",
                  feedback: "This focuses on the clauses that could sink the business. A liability cap linked to the contract value and a fair termination notice are standard requests. An attorney's review is proportionate for a contract worth R96 000 a year, and her insurer can confirm what is covered.",
                },
                {
                  text: "Sign it and rely on the hotel's goodwill if anything goes wrong.",
                  quality: "poor",
                  feedback: "Goodwill disappears when losses are large. Courts generally enforce what businesses signed. If the contract says unlimited liability, that is the starting point in any dispute.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A clear quote with good terms, accepted in writing, covers most routine transactions.",
                "Focus on the clauses that answer common disputes: parties, scope, price, timing, changes, warranties, liability, ownership, termination and disputes.",
                "Contract in the company's correct name to avoid personal liability.",
                "Negotiate the few clauses that create unacceptable risk in a client's contract, especially unlimited liability.",
              ],
            },
          ],
        },
        {
          id: "m1-terms-and-esignatures",
          title: "Terms and conditions and signing electronically",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `**Standard terms and conditions** let you agree the same rules with every customer without negotiating each time. They only bind a customer if the customer agreed to them before or when the contract was made. Terms that appear for the first time on an invoice after the job is done generally come too late. Make sure the customer sees and accepts your terms at the quote or order stage, for example by signing a quote that includes them, or by ticking a box on your website before paying.

Some terms need special attention. Under the Consumer Protection Act, terms that limit your liability, waive the consumer's rights or create risks the consumer might not expect must be drawn to the consumer's attention in a conspicuous way, and the consumer must have an adequate opportunity to understand them. Terms must also be in plain language. We cover this in Module 3.

**Signing electronically.** The Electronic Communications and Transactions Act (ECTA) recognises electronic agreements and electronic signatures. In general:

- Where the parties agree to contract electronically, an **ordinary electronic signature** is usually enough. This can be a typed name, a scanned signature, a click to accept, or an e-signature platform. An email or WhatsApp reply that clearly accepts a quote can also form a contract.
- Where a law requires a signature and does not say what kind, or where the parties agree on it, an **advanced electronic signature** is needed. Advanced electronic signatures come from accredited providers that verify the signer's identity.
- A few documents still require a handwritten signature, for example an agreement to sell land and a will. For high-risk documents such as suretyships, many attorneys advise using an advanced electronic signature or signing on paper.

For everyday small business contracts, a reputable e-signature platform that records who signed, when, and from which email address gives you good evidence.`,
            },
            {
              type: "scenario",
              title: "Terms on the invoice",
              situation: `Bright Spark's old process sent customers a short quote by WhatsApp. Its full terms, including a clause limiting its liability to the contract price and charging 2% a month on late payments, were printed only on the back of the final invoice. A customer whose roof leaked after installation says she never agreed to any limitation of liability.`,
              question: "What is the most likely position, and what should Ayesha change?",
              options: [
                {
                  text: "The terms bind the customer because they were on the invoice, so nothing needs to change.",
                  quality: "poor",
                  feedback: "Terms introduced for the first time after the contract was made, on a final invoice, are unlikely to bind the customer. A limitation of liability for a consumer also has to be drawn to her attention before she agreed.",
                },
                {
                  text: "The terms probably do not bind the customer, because she did not see or agree to them when the contract was made. Ayesha should attach the full terms to every quote, highlight the important clauses and get written acceptance before work starts.",
                  quality: "best",
                  feedback: "Correct. Terms bind when they are agreed at the time of contracting. Highlighting the limitation of liability and any charges, and getting acceptance at the quote stage, fixes the problem for future jobs. For the roof leak, Ayesha should investigate the facts and speak to her insurer.",
                },
                {
                  text: "Terms and conditions never bind consumers in South Africa, so there is no point having them.",
                  quality: "poor",
                  feedback: "Terms and conditions can bind consumers if they are properly brought to their attention, in plain language, and do not take away rights the Consumer Protection Act gives. They are valuable; they just need to be used correctly.",
                },
                {
                  text: "Ayesha should email the customer the terms now and ask her to accept them retrospectively.",
                  quality: "ok",
                  feedback: "Asking a customer in a dispute to accept new terms after the fact is unlikely to work, and it may look like an attempt to change the deal. Fix the process for future customers instead, and handle this dispute on its facts.",
                },
              ],
            },
            {
              type: "reflection",
              key: "le-m1-contracts",
              prompt: "Look at the last three agreements your business made with customers or suppliers. Could you prove the scope, price and terms of each one if there were a dispute tomorrow? What one change to your process would close the biggest gap?",
            },
            {
              type: "takeaways",
              items: [
                "Standard terms bind only if the customer agreed to them at or before the time of contracting.",
                "Highlight terms that limit liability or create unexpected risks, and write them in plain language.",
                "ECTA recognises electronic agreements; an ordinary e-signature is usually enough for everyday contracts.",
                "Use an advanced electronic signature or paper for high-risk documents, and remember a few documents (such as agreements to sell land and wills) need a handwritten signature.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1-q1",
          prompt: "A supplier verbally agrees on the phone to deliver 30 panels at R2 100 each by Friday, and you confirm by email the same day. The panels do not arrive. Which statement is correct?",
          options: [
            "There is no contract because nothing was signed",
            "There is a contract only if the supplier's director signed a document",
            "There is likely a binding contract, and your confirming email is useful evidence of its terms",
            "There is a contract only if you paid in advance",
          ],
          correctIndex: 2,
          explanation: "Most contracts in South Africa are valid without a signature. The verbal agreement is binding, and your email confirming the quantity, price and delivery date helps prove the terms.",
        },
        {
          id: "m1-q2",
          prompt: "Which clause most directly prevents disputes about extra work that a customer requests halfway through a job?",
          options: [
            "A clause requiring any change of scope or price to be agreed in writing before the work is done",
            "A clause naming the parties",
            "A dispute resolution clause",
            "A clause about who bears risk before delivery",
          ],
          correctIndex: 0,
          explanation: "A change-control clause means extra work and its price are agreed in writing first, so there is no argument afterwards about whether it was included.",
        },
        {
          id: "m1-q3",
          prompt: "An online shop wants its terms and conditions to bind customers. What is the best approach?",
          options: [
            "Print the terms on the delivery note inside the parcel",
            "Email the terms after delivery",
            "Mention on the website footer that terms exist somewhere",
            "Show the terms before payment, highlight important clauses, and require customers to tick to accept them",
          ],
          correctIndex: 3,
          explanation: "Terms bind when the customer agrees to them at or before contracting. Showing them before payment, highlighting the important ones and requiring acceptance gives the strongest position.",
        },
        {
          id: "m1-q4",
          prompt: "A small business wants to sign a three-year office lease and its customer service agreements electronically. Which statement best reflects ECTA in general terms?",
          options: [
            "Electronic signatures are never valid in South Africa",
            "An ordinary electronic signature is generally enough where the parties agree to sign electronically, while a few documents need an advanced electronic signature or a handwritten signature",
            "Only advanced electronic signatures are valid for any business contract",
            "Electronic signatures are only valid if witnessed by a commissioner of oaths",
          ],
          correctIndex: 1,
          explanation: "ECTA generally recognises ordinary electronic signatures where parties agree to them. Advanced electronic signatures are needed in specific cases, and a few documents still need handwritten signatures.",
        },
      ],
    },
    //  MODULE 2
    {
      id: "m2-popia",
      title: "POPIA for Small Businesses",
      summary:
        "What the Protection of Personal Information Act requires of a small business: lawful processing, the Information Officer, direct marketing consent and what to do when personal information is compromised.",
      lessons: [
        {
          id: "m2-lawful-processing",
          title: "Lawful processing and the Information Officer",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `The **Protection of Personal Information Act (POPIA)** applies to almost every business, including very small ones. If you keep customer names, phone numbers, addresses, ID numbers, employee records or even a WhatsApp list of clients, you are **processing personal information**. POPIA calls you the **responsible party**, and the people whose information you hold are **data subjects**.

POPIA does not stop you using personal information. It requires you to use it lawfully, for a clear purpose, and to keep it safe. It sets out **eight conditions for lawful processing**:`,
            },
            {
              type: "framework",
              title: "POPIA's eight conditions, in plain terms",
              steps: [
                { name: "Accountability", description: "You are responsible for complying, including when a supplier (an \"operator\", such as your cloud provider or payroll bureau) processes information for you." },
                { name: "Processing limitation", description: "Collect only what you need, lawfully, with a valid justification such as consent, a contract, a legal obligation or a legitimate interest. Collect it from the person directly where possible." },
                { name: "Purpose specification", description: "Collect information for a specific, defined purpose, and keep it only as long as you need it for that purpose (unless the law requires you to keep it longer)." },
                { name: "Further processing limitation", description: "Do not use information for a new purpose that is incompatible with the original one. Customer details collected for an installation are not automatically available for any marketing you like." },
                { name: "Information quality", description: "Take reasonable steps to keep information accurate and up to date." },
                { name: "Openness", description: "Tell people what you are collecting, why, and who you share it with, usually through a privacy notice." },
                { name: "Security safeguards", description: "Protect information with reasonable technical and organisational measures: passwords, encryption, access controls, staff training and secure disposal. Report security compromises." },
                { name: "Data subject participation", description: "People can ask what information you hold about them, and ask you to correct or delete it." },
              ],
            },
            {
              type: "text",
              md: `**The Information Officer.** Every business has an Information Officer. For a private body, POPIA makes the **head of the organisation** (for a company, usually the managing director or CEO) the Information Officer by default. The head can delegate the role, for example to a trusted manager, using a written delegation, and can appoint deputy Information Officers.

The Information Officer is responsible for encouraging compliance, dealing with requests from data subjects, working with the Information Regulator, and making sure a compliance framework is in place. Information Officers must be **registered with the Information Regulator**. At the time of writing (2026), registration is free and done through the Regulator's eServices portal. Check the current process on inforegulator.org.za.

Related to POPIA, the **Promotion of Access to Information Act (PAIA)** sets out how people can request records from your business. The Regulator publishes guidance on PAIA manuals and which businesses must have one; check its website for what currently applies to you.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Bright Spark's information map",
              md: `Ayesha spends an afternoon listing what Bright Spark holds:

| Information | Purpose | Where it is kept |
|---|---|---|
| 900 past customers: names, addresses, phone numbers, emails, ID numbers on some quotes | Installations, warranties, maintenance | Accounting system, admin laptop, WhatsApp |
| 400 enquiries who never bought | Quotes | Admin laptop spreadsheet, WhatsApp |
| Employee records: IDs, bank details, medical certificates | Payroll and HR | Payroll provider, filing cabinet |
| Photos of customers' homes and electrical boards | Installation records | Installers' phones |

She realises Bright Spark collected ID numbers it does not need, that installers keep customer photos on personal phones, and that nobody had registered as Information Officer. She registers herself, stops collecting ID numbers on quotes, and moves installation photos to a company folder with access control.`,
            },
            {
              type: "scenario",
              title: "Who should be Information Officer?",
              situation: `Ayesha's administrator, Zanele, handles most customer records. Ayesha suggests Zanele register as Information Officer "so I don't have to worry about POPIA any more". Zanele has had no training and no authority to change how the business handles information.`,
              question: "What is the best approach?",
              options: [
                {
                  text: "Delegate the role to Zanele and stop thinking about it; once delegated, POPIA is no longer the owner's concern.",
                  quality: "poor",
                  feedback: "Delegation does not remove the business's accountability, or Ayesha's as its head. An Information Officer without training or authority cannot make the changes compliance requires.",
                },
                {
                  text: "Ayesha remains Information Officer (or delegates in writing to someone with authority and training), registers with the Regulator, and appoints Zanele as a deputy with clear duties and training.",
                  quality: "best",
                  feedback: "This puts responsibility where the authority is, while using Zanele's day-to-day knowledge. Registering, training Zanele and documenting their roles gives Bright Spark a workable compliance structure.",
                },
                {
                  text: "Nobody needs to register; small businesses are exempt from POPIA.",
                  quality: "poor",
                  feedback: "POPIA has no general exemption for small businesses. Any business processing personal information must comply, and Information Officers must be registered with the Regulator.",
                },
                {
                  text: "Hire an external consultant to be Information Officer so nobody internal is responsible.",
                  quality: "poor",
                  feedback: "The aim of this option, that nobody internal is responsible, is the problem. The head of the business remains accountable under POPIA, and the Regulator's guidance expects Information Officers and deputies to be people within the organisation. Consultants can help build a compliance framework, but they support the role; they cannot take the responsibility away.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "POPIA applies to almost every business that holds personal information, regardless of size.",
                "Follow the eight conditions: collect only what you need, for a clear purpose, keep it accurate and secure, and be open about it.",
                "The head of the business is the Information Officer by default and can delegate the role in writing.",
                "Register your Information Officer with the Information Regulator (free at the time of writing).",
              ],
            },
          ],
        },
        {
          id: "m2-direct-marketing",
          title: "Direct marketing and consent",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Direct marketing is where many small businesses get POPIA wrong. Section 69 of POPIA sets strict rules for **direct marketing by electronic communication**: emails, SMSes, WhatsApp messages and similar. The Information Regulator's Guidance Note on direct marketing (December 2024) also treats phone calls as electronic communication, although some commentators dispute this. Until the position is settled, the safe course is to apply the same rules to marketing calls.

In plain terms, at the time of writing:

- **You need consent** to send electronic direct marketing to a person, unless the customer exception applies.
- **You may approach a non-customer only once** to ask for consent, and only if they have not previously refused. The Regulator expects consent to be requested in a form substantially like its prescribed Form 4.
- **The existing customer exception.** You may market to your own customers without fresh consent if you obtained their details in the context of selling them a product or service, you market your own similar products or services, and you gave them a chance to opt out when you collected their details and in every message.
- **Every message must** identify who sent it and give a simple way to opt out. Keep a record of people who have opted out, and honour opt-outs promptly.
- **Silence is not consent**, and neither is a pre-ticked box.

Bought lists are a particular risk. You generally cannot prove that the people on a purchased list consented to marketing from you, so marketing to them electronically is likely to break POPIA.`,
            },
            {
              type: "table",
              caption: "Bright Spark's marketing list, sorted by what POPIA allows",
              headers: ["Group", "Size", "Electronic marketing allowed?", "Condition"],
              rows: [
                ["Past customers who bought an installation", "900", "Yes, for similar products and services", "Opt-out offered at collection and in every message"],
                ["Enquiries who got a quote but never bought", "400", "Only with consent", "One approach to ask for consent; respect refusals"],
                ["Purchased list of 5 000 numbers from a lead seller", "5 000", "No", "Cannot show consent; do not use"],
                ["People who replied STOP", "37", "No", "Record and never message again"],
              ],
            },
            {
              type: "scenario",
              title: "The winter promotion",
              situation: `Bright Spark's salesperson, Ruan, wants to send a WhatsApp promotion for a new battery upgrade to "everyone we've got": the 900 past customers, the 400 people who received quotes but did not buy, and a list of 5 000 numbers he bought for R1 500 from a lead seller.`,
              question: "What should Ayesha approve?",
              options: [
                {
                  text: "Send to all 6 300; WhatsApp is not really marketing, it's just messaging.",
                  quality: "poor",
                  feedback: "Promotional WhatsApp messages are direct marketing by electronic communication. Sending them to people without consent, especially a purchased list, risks complaints to the Information Regulator and enforcement action.",
                },
                {
                  text: "Send the upgrade offer to the 900 past customers, with Bright Spark's name and an opt-out in each message; send the 400 enquiries one consent request; delete the bought list.",
                  quality: "best",
                  feedback: "Correct. A battery upgrade is a similar product for existing customers, so the customer exception can apply if they were offered an opt-out. The 400 enquiries never bought, so the safer course is a single consent request. The bought list cannot be used.",
                },
                {
                  text: "Send only to the bought list, since those people are not Bright Spark's customers and so POPIA does not apply.",
                  quality: "poor",
                  feedback: "This gets it backwards. POPIA's consent requirement applies most strictly to people who are not your customers. A bought list is the riskiest group of all.",
                },
                {
                  text: "Send nothing; POPIA bans all direct marketing.",
                  quality: "ok",
                  feedback: "Caution is understandable, but POPIA does not ban direct marketing. It regulates it. Bright Spark can lawfully market to its own customers and to people who consent, which is where its best prospects are anyway.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Electronic direct marketing (email, SMS, WhatsApp and, in the Regulator's view, calls) needs consent unless the existing customer exception applies.",
                "You may approach a non-customer only once to request consent.",
                "Existing customers can receive marketing for similar products if they were given an opt-out at collection and in every message.",
                "Every message must identify you and offer an easy opt-out; keep and honour an opt-out list.",
                "Do not use bought lists for electronic marketing.",
              ],
            },
          ],
        },
        {
          id: "m2-security-and-breaches",
          title: "Security safeguards and breach notification",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `POPIA requires reasonable security measures to protect personal information against loss, damage and unauthorised access. "Reasonable" depends on the information and the risks. For most small businesses, the basics prevent the majority of incidents:

- Passwords and screen locks on every device, with multi-factor authentication on email and cloud accounts.
- Full-disk encryption on laptops and phones that hold customer information.
- Access limited to the people who need it, and removed when someone leaves.
- Regular, protected backups.
- Written agreements with operators (such as your payroll provider or cloud software) requiring them to keep information secure.
- Staff trained to spot phishing and to handle information carefully.
- Secure disposal of paper and old devices.

**When things go wrong.** Section 22 of POPIA requires you to notify the **Information Regulator** and the affected **data subjects** where there are reasonable grounds to believe personal information has been accessed or acquired by an unauthorised person. This is called a **security compromise**. You must notify as soon as reasonably possible after discovering it. Since April 2025, notifications to the Regulator must be submitted through the Regulator's **eServices portal**. The Regulator's guidance is to report early on the information you have and update the notification as you learn more.

The notice to data subjects must be in writing (for example, by email or letter, or in some cases a website or media notice) and should give enough information for them to protect themselves: what happened, what information was involved, what you are doing, and what they should do, such as watching for phishing messages.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "The stolen laptop",
              md: `On a Monday morning, Zanele's laptop is stolen from her car outside a client's premises. It holds a spreadsheet of **840 customer records**: names, addresses, phone numbers and, for older quotes, ID numbers. The laptop had a password, but the hard drive was **not encrypted**, so a thief could remove it and read the files.

Ayesha opens a police case, changes all the passwords the laptop had stored, and notes what was on it. As Information Officer, she must now decide what to do under POPIA.`,
            },
            {
              type: "scenario",
              title: "Notify or not?",
              situation: `Ayesha's first instinct is to say nothing. "It was probably stolen for resale. Nobody will look at a spreadsheet," she says. "If we notify 840 customers, we'll look careless and lose business."`,
              question: "What should Bright Spark do?",
              options: [
                {
                  text: "Say nothing; the thief probably wanted the hardware, not the data.",
                  quality: "poor",
                  feedback: "POPIA's trigger is reasonable grounds to believe information was accessed or acquired by an unauthorised person. An unencrypted laptop in a thief's hands meets that test. Failing to notify is itself a breach of POPIA and makes things worse if the data is later misused.",
                },
                {
                  text: "Wait three months to see if anyone complains, then decide.",
                  quality: "poor",
                  feedback: "POPIA requires notification as soon as reasonably possible. Waiting leaves customers exposed to identity fraud and phishing without warning, and delays make a regulatory response more likely to be severe.",
                },
                {
                  text: "Notify the Information Regulator through its eServices portal and the 840 customers in writing as soon as reasonably possible, explaining what happened and what they should watch for, then fix the gap by encrypting all devices.",
                  quality: "best",
                  feedback: "Correct. Prompt, honest notification meets the legal requirement and usually preserves more trust than silence that is later discovered. Customers with ID numbers in the file should be told specifically, so they can watch for fraud. Encryption would have made this a much smaller incident.",
                },
                {
                  text: "Notify only the customers whose ID numbers were on the spreadsheet, and not the Regulator.",
                  quality: "poor",
                  feedback: "Prioritising the customers at highest risk is sensible, but deliberately not notifying the Regulator breaches section 22 of POPIA, which requires notification to both the Regulator and all affected data subjects. Leaving out some of the 840 customers is also a breach. Tell the high-risk customers specifically, but notify everyone required.",
                },
              ],
            },
            {
              type: "reflection",
              key: "le-m2-popia",
              prompt: "If one of your business's laptops or phones were stolen today, what personal information would be on it, and would it be encrypted? Who would notify the Regulator, and how?",
            },
            {
              type: "takeaways",
              items: [
                "Reasonable security for a small business starts with passwords, multi-factor authentication, encryption, access control, backups and staff training.",
                "Notify the Information Regulator and affected people as soon as reasonably possible after a security compromise.",
                "At the time of writing, notifications to the Regulator must go through its eServices portal.",
                "Tell affected people what happened, what information was involved and what they should do.",
                "Encryption can turn a serious breach into a minor incident.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2-q1",
          prompt: "A one-person bookkeeping practice keeps clients' names, tax numbers and bank statements. Does POPIA apply?",
          options: [
            "No, POPIA applies only to companies with more than 50 employees",
            "Yes; any business processing personal information must comply, and its head is the Information Officer by default",
            "No, because the information is used for tax purposes",
            "Only if the practice is VAT registered",
          ],
          correctIndex: 1,
          explanation: "POPIA has no small business exemption. A sole practitioner processing clients' personal information is a responsible party, and as head of the business is its Information Officer.",
        },
        {
          id: "m2-q2",
          prompt: "A gym collected members' contact details when they signed up, offering an opt-out from marketing at that time. It now wants to email members about a new personal training package. Which statement is correct?",
          options: [
            "It must get fresh written consent from every member first",
            "It may never email members about anything except their account",
            "It may only use post, not email",
            "It can rely on the existing customer exception, provided every email identifies the gym and offers an easy opt-out",
          ],
          correctIndex: 3,
          explanation: "The members are existing customers, the package is a similar service, and they were offered an opt-out at collection. Each message must still identify the sender and include an opt-out.",
        },
        {
          id: "m2-q3",
          prompt: "An employee's phone, containing a WhatsApp group of 200 clients and photos of their ID documents, is stolen. The phone had no screen lock. What must the business do?",
          options: [
            "Notify the Information Regulator and the affected clients as soon as reasonably possible, and improve device security",
            "Nothing, because WhatsApp messages are not personal information",
            "Only report the theft to the police",
            "Ask the employee to buy a new phone and restore the group",
          ],
          correctIndex: 0,
          explanation: "Unprotected client information, including ID documents, in the hands of a thief is a security compromise. POPIA requires prompt notification to the Regulator and the affected clients, and the business should fix the weakness (screen locks, encryption, company devices).",
        },
        {
          id: "m2-q4",
          prompt: "A furniture maker collected customer addresses to deliver orders. Its owner now wants to sell the address list to a security company for R5 000. What does POPIA's purpose and further processing logic suggest?",
          options: [
            "This is fine because the customers' addresses are not sensitive",
            "This is fine if the security company promises not to share the list",
            "Selling the list is a new, incompatible purpose; without the customers' consent it is likely to break POPIA",
            "This is fine as long as the price is reasonable",
          ],
          correctIndex: 2,
          explanation: "The addresses were collected for delivery. Selling them to a third party for its marketing is an incompatible new purpose, which generally requires consent from the people concerned.",
        },
      ],
    },
    //  MODULE 3
    {
      id: "m3-consumer-and-credit",
      title: "Selling to Consumers: CPA and NCA",
      summary:
        "The Consumer Protection Act essentials every business selling to the public must know, and when the National Credit Act applies if you let customers pay over time.",
      lessons: [
        {
          id: "m3-cpa-essentials",
          title: "Consumer Protection Act essentials",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `The **Consumer Protection Act (CPA)** gives consumers rights when they buy goods and services, and puts duties on suppliers. It applies to most transactions with individuals, and also to transactions with small businesses. At the time of writing (2026), the CPA does not protect a business customer (a juristic person, such as a company) whose asset value or annual turnover is **R2 million or more**. So Bright Spark's homeowner customers are protected; its larger commercial clients usually are not, but its smallest business clients may be.

The essentials for a small business:

**1. Plain language.** Notices, terms and documents must be in plain language that an ordinary consumer can understand. Terms that limit your liability, involve risks the consumer might not expect, or require the consumer to give up rights must be drawn to the consumer's attention conspicuously, before they agree.

**2. Quality and the implied warranty.** Consumers are entitled to goods that are reasonably suitable for their purpose, of good quality, in good working order and free of defects, and durable for a reasonable period. If goods fail to meet this standard within **six months** of delivery, the consumer can choose to have them **repaired, replaced or refunded** (section 56). If a repaired item fails again within three months of repair, the consumer can ask for a replacement or refund. You cannot contract out of this with a "no refunds" sign. The six months is a minimum: if your own warranty is longer, honour it.

**3. Services.** Consumers are entitled to services performed timeously, with proper notice of delays, in a manner and quality that people are generally entitled to expect. If not, the consumer can require the supplier to fix the problem or refund a reasonable part of the price.

**4. Returns.** There is no general right to return goods simply because the customer changed their mind in a shop. But the CPA gives specific return rights, for example when goods were bought for a purpose the customer told you about and are not suitable for it (generally within 10 business days), or when the customer did not have an opportunity to examine goods before delivery. Many businesses offer a more generous voluntary returns policy as good service.

**5. Cooling-off for direct marketing.** If a sale results from **direct marketing** (for example, a door-to-door sale, a cold call or an unsolicited approach), the consumer can cancel within **five business days** of the agreement or delivery, whichever is later, without reason or penalty (section 16). The supplier must refund payments within a set time after the cancellation or return of goods.

**6. Fair dealing and disclosure.** No misleading claims about your products, prices or results. Display prices, and do not charge more than the displayed price.`,
            },
            {
              type: "table",
              caption: "Which CPA right applies? (at the time of writing)",
              headers: ["Situation", "Consumer's right", "Time limit"],
              rows: [
                ["Inverter fails after four months of normal use", "Choose repair, replacement or refund", "Within six months of delivery (s56)"],
                ["Customer bought a battery after a door-to-door sales visit and regrets it", "Cancel without reason or penalty", "Five business days (s16)"],
                ["Customer told you she needed a system to run a borehole pump and it cannot", "Return goods unsuitable for a disclosed purpose", "Generally 10 business days (s20)"],
                ["Customer simply prefers a different colour panel frame, bought in store", "No statutory right; your returns policy applies", "As per your policy"],
              ],
            },
            {
              type: "scenario",
              title: "The failed inverter",
              situation: `Five months after installation, Mrs Naidoo's inverter fails during normal use. Bright Spark's terms say: "All equipment carries the manufacturer's warranty only. Bright Spark accepts no responsibility for equipment failure." Ruan suggests telling her to deal with the manufacturer directly, which could take six weeks.`,
              question: "What should Bright Spark do?",
              options: [
                {
                  text: "Refer her to the manufacturer, as the terms say; the terms are binding.",
                  quality: "poor",
                  feedback: "The CPA's implied warranty applies to the supplier as well as the manufacturer, and terms cannot take that right away. Within six months, Mrs Naidoo can look to Bright Spark to repair, replace or refund.",
                },
                {
                  text: "Accept responsibility under the CPA: offer repair, replacement or refund at her choice, then claim from the manufacturer under Bright Spark's own supplier warranty. Fix the terms so they do not contradict the CPA.",
                  quality: "best",
                  feedback: "Correct. The consumer chooses the remedy, and Bright Spark recovers its cost from the manufacturer or distributor. Updating the terms prevents future misunderstandings and potential complaints about misleading terms.",
                },
                {
                  text: "Repair it only if she pays a call-out fee, since the failure was not Bright Spark's fault.",
                  quality: "poor",
                  feedback: "Within the six-month implied warranty, the consumer is entitled to a remedy without paying extra for the defect. Charging a call-out fee for a warranty repair undermines her rights.",
                },
                {
                  text: "Offer a 10% discount on a new inverter as a goodwill gesture.",
                  quality: "poor",
                  feedback: "Goodwill is nice, but offering a discount in place of her statutory remedy denies rights the CPA gives her: within six months she is entitled to a free repair, a replacement or a refund, at her choice. Offering less than the law requires breaches the Act and invites a complaint to the National Consumer Commission or a consumer ombud.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "The CPA protects individuals and, at the time of writing, juristic persons with asset value and turnover below R2 million.",
                "Defective goods within six months: the consumer chooses repair, replacement or refund, and terms cannot remove this right.",
                "Sales from direct marketing carry a five-business-day cooling-off right.",
                "There is no general right to return goods for a change of mind, but there are specific return rights.",
                "Write terms and notices in plain language and highlight risky clauses.",
              ],
            },
          ],
        },
        {
          id: "m3-offering-credit",
          title: "When the National Credit Act applies",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Letting customers pay over time can win sales. It can also turn your business into a **credit provider** under the **National Credit Act (NCA)**, which comes with registration, affordability assessments, prescribed documents and limits on fees and interest.

The NCA generally applies when you defer payment and charge for it. In broad terms, you are likely to be giving credit if:

- the customer pays in instalments over time, **and**
- you charge interest, a fee or a higher price for paying over time.

Common examples: instalment sales, lay-bys with charges, store accounts that charge interest, and loans to customers.

**Registration.** Since November 2016, the registration threshold has been **nil**: in general, any business that is a credit provider under the NCA must register with the **National Credit Regulator (NCR)**, regardless of how small its credit book is. Registered credit providers must, among other things, assess affordability before granting credit, use the prescribed forms and disclosures, comply with limits on interest and fees, and follow the Act's debt collection rules. Lending without registration when you are required to register can make the credit agreement unlawful, with serious consequences for recovering the money.

**Incidental credit.** A different situation arises when you invoice a customer for payment in full by a due date, and only charge interest or a fee if they pay late. That kind of arrangement is treated as **incidental credit**, and only parts of the NCA apply to it. Whether a particular arrangement is incidental credit depends on its details, so take advice before you design payment terms.

**Business customers.** The NCA's protections are aimed mainly at consumers and smaller businesses. Credit given to larger juristic persons is largely outside the Act. Check with an attorney if most of your credit customers are companies.

**The simplest alternatives.** Many small businesses avoid becoming credit providers by referring customers to a registered finance provider (such as a bank or a specialist solar finance company), taking a deposit and requiring the balance on completion, or allowing instalments only where no interest or fee is charged and the price is the same as for cash. Even then, check the arrangement with an attorney.`,
            },
            {
              type: "scenario",
              title: "The instalment idea",
              situation: `To compete with larger installers, Ruan proposes that Bright Spark let customers pay the R47 500 balance on a typical job in **six monthly instalments of R8 500** (R51 000 in total, so R3 500 more than paying cash on completion). Bright Spark is not registered with the NCR.`,
              question: "What is the best response?",
              options: [
                {
                  text: "Go ahead; the NCA only applies to banks and big retailers.",
                  quality: "poor",
                  feedback: "The NCA applies to any credit provider, and the registration threshold is nil. Charging R3 500 extra to pay over six months is a charge for credit, which makes Bright Spark a credit provider for these deals.",
                },
                {
                  text: "Go ahead but call the R3 500 an \"admin fee\" rather than interest.",
                  quality: "poor",
                  feedback: "Renaming the charge does not change what it is. The NCA looks at the substance: payment is deferred and the customer pays more for it. Disguising credit charges could also mislead consumers.",
                },
                {
                  text: "Either register with the NCR and comply fully (affordability checks, prescribed agreements and fee limits), or partner with a registered finance provider and keep Bright Spark's own terms to deposit plus payment on completion.",
                  quality: "best",
                  feedback: "Correct. Running a compliant credit operation is real work and risk. For a six-person installer, partnering with a registered solar finance provider usually gives customers the same benefit without Bright Spark becoming a lender. Either way, take legal advice before launching.",
                },
                {
                  text: "Offer the instalments with no extra charge and no paperwork, to keep it simple.",
                  quality: "ok",
                  feedback: "Removing the charge reduces the NCA risk, but Bright Spark would carry R47 500 of unpaid balances per customer with nothing in writing. If several customers stop paying, its cash flow suffers badly. Interest-free instalments still need a clear written agreement and legal input.",
                },
              ],
            },
            {
              type: "reflection",
              key: "le-m3-consumer",
              prompt: "Review your returns policy, warranty terms and payment terms. Does any wording contradict the CPA's implied warranty, or does any arrangement look like credit under the NCA? What would you change first?",
            },
            {
              type: "takeaways",
              items: [
                "Deferring payment and charging for it generally makes you a credit provider under the NCA.",
                "Since November 2016, credit providers must register with the NCR regardless of size.",
                "Interest or fees charged only on late payment of an account due in full is treated differently (incidental credit); get advice on the details.",
                "Renaming a credit charge does not avoid the Act.",
                "Partnering with a registered finance provider is often simpler than becoming a credit provider yourself.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3-q1",
          prompt: "A homeowner's new geyser timer, installed by a small electrical business, stops working after three months of normal use. What can the homeowner require under the CPA?",
          options: [
            "Repair, replacement or a refund, at the homeowner's choice",
            "Nothing, if the business's terms say \"no refunds\"",
            "Only the manufacturer's warranty process",
            "Only a repair, at the business's choice",
          ],
          correctIndex: 0,
          explanation: "Within six months of delivery, defective goods give the consumer the choice of repair, replacement or refund. Terms cannot remove this right, and the supplier is responsible alongside the manufacturer.",
        },
        {
          id: "m3-q2",
          prompt: "A salesperson knocks on doors and sells a water filter for R4 500. Three days later the buyer changes her mind. What applies?",
          options: [
            "She has no right to cancel because she signed",
            "She must pay a 50% cancellation fee",
            "She can cancel within five business days without reason or penalty, because the sale resulted from direct marketing",
            "She can cancel only if the filter is defective",
          ],
          correctIndex: 2,
          explanation: "Door-to-door selling is direct marketing, so the CPA's five-business-day cooling-off right applies. The supplier must refund her after cancellation.",
        },
        {
          id: "m3-q3",
          prompt: "A company with annual turnover of R15 million buys office furniture that turns out to be poorly made. Does the CPA protect it?",
          options: [
            "Yes, the CPA protects every buyer",
            "No; at the time of writing, juristic persons with turnover or asset value of R2 million or more are not protected, so the company relies on its contract and the common law",
            "Yes, but only for the first 10 business days",
            "Only if the furniture was bought online",
          ],
          correctIndex: 1,
          explanation: "The CPA does not protect juristic persons at or above the R2 million threshold. A company with R15 million turnover relies on its contract and general contract law.",
        },
        {
          id: "m3-q4",
          prompt: "A spaza-style grocery lets regular customers buy groceries and pay at month end. It charges 3% on any amount not paid by the 7th of the next month. What is the best description?",
          options: [
            "It is definitely not credit, so no law applies",
            "It is a bank loan",
            "It is a fixed-term lease",
            "It may be incidental credit: payment in full is due, and a charge applies only if paid late, so only parts of the NCA apply; the owner should check the details",
          ],
          correctIndex: 3,
          explanation: "Where an account is due in full and a fee or interest is charged only on late payment, the arrangement may be incidental credit, to which only parts of the NCA apply. The details matter, so advice is wise.",
        },
      ],
    },
    //  MODULE 4
    {
      id: "m4-employment-basics",
      title: "Employment Basics",
      summary:
        "The minimum conditions every employer must meet under the BCEA and the National Minimum Wage Act, written particulars of employment, and what a fair dismissal requires under the LRA.",
      lessons: [
        {
          id: "m4-bcea-minimums",
          title: "BCEA minimums and written particulars",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `As soon as you employ someone, a set of minimum conditions applies automatically, whatever you agree with the employee. The main sources are the **Basic Conditions of Employment Act (BCEA)** and the **National Minimum Wage Act**. You can give employees better terms than the minimum, but not worse. This lesson covers the basics; the course Hiring Your First People covers recruiting, onboarding and keeping good staff.

**Minimum wage.** At the time of writing, the national minimum wage is **R30.23 per ordinary hour**, from **1 March 2026**. It is usually adjusted each year from 1 March, and some sectors have their own rates. Allowances such as transport, tools, food or accommodation, and tips and bonuses, do not count towards the minimum. Check the current rate on labour.gov.za.

**Hours.** At the time of writing, the BCEA limits ordinary hours to **45 hours a week**, and overtime to **10 hours a week**, by agreement. Overtime must be paid at a premium rate set by the Act or given as agreed time off. Some employees above an earnings threshold set by the Minister are excluded from certain working time provisions; check the current threshold.

**Leave.** The BCEA's main leave entitlements are:`,
            },
            {
              type: "table",
              caption: "Key BCEA leave entitlements (at the time of writing)",
              headers: ["Type", "Minimum entitlement", "Notes"],
              rows: [
                ["Annual leave", "21 consecutive days per annual leave cycle (equal to 15 working days for a five-day week), or by agreement one day for every 17 days worked", "Must be granted within six months after the end of the cycle"],
                ["Sick leave", "The number of days the employee would normally work in six weeks, over each 36-month cycle (30 days for a five-day week)", "In the first six months, one day for every 26 days worked"],
                ["Family responsibility leave", "Three days a year", "For employees with more than four months' service who work at least four days a week; for events such as a child's birth or illness, or a close family member's death"],
                ["Maternity and parental leave", "Set by the BCEA, with income support through UIF", "These provisions change; check the current rules on labour.gov.za before applying them"],
              ],
            },
            {
              type: "text",
              md: `**Written particulars.** Section 29 of the BCEA requires employers to give each employee, when they start, written particulars of their employment. These include matters such as the employer's details, the employee's job and place of work, the start date, ordinary hours and days of work, wage and how it is calculated, overtime rate, other benefits, leave, and the notice period. A clear written employment contract that covers these points meets the requirement and protects both sides. Keep the particulars up to date when terms change.

**Notice.** If either party ends the employment, the BCEA's minimum notice periods, in writing, are **one week** for employees with six months' service or less, **two weeks** for more than six months but not more than a year, and **four weeks** for more than a year (with some exceptions). An employer can pay the employee in lieu of notice.

**Registrations and records.** Employers must register for UIF, and with SARS for PAYE and usually the Skills Development Levy, and must keep records of time worked and pay. Employers must also register with the Compensation Fund for injury-on-duty cover. The course SA Tax for Small Business covers payroll taxes.`,
            },
            {
              type: "scenario",
              title: "The handshake hire",
              situation: `Bright Spark is busy, so Ayesha takes on a new installer's assistant, Sizwe, on a handshake: "R6 000 a month, Monday to Saturday, 7am to 5pm, you'll get leave when it's quiet." Sizwe works about 55 hours a week. There is nothing in writing.`,
              question: "What is wrong, and what should Ayesha do?",
              options: [
                {
                  text: "Nothing is wrong; employment terms are whatever the two parties agree.",
                  quality: "poor",
                  feedback: "The BCEA and minimum wage apply automatically and cannot be waived by agreement. Sizwe's hours exceed the 45-hour ordinary limit, and his pay is likely below the minimum wage for the hours he works.",
                },
                {
                  text: "Give Sizwe written particulars, set ordinary hours within the 45-hour limit with any overtime agreed and properly paid, check his pay against the minimum wage for all hours worked, and apply BCEA leave.",
                  quality: "best",
                  feedback: "Correct. At about 55 hours a week (roughly 238 hours a month), R6 000 works out at about R25 an hour, below the R30.23 minimum. The fix is written terms, lawful hours, correct pay for ordinary hours and overtime, statutory leave and payroll registrations.",
                },
                {
                  text: "Call Sizwe an independent contractor so the BCEA does not apply.",
                  quality: "poor",
                  feedback: "Labelling someone a contractor does not change the reality. If Ayesha controls Sizwe's hours, tasks and tools and he works only for Bright Spark, he is very likely an employee in law, with all the BCEA protections.",
                },
                {
                  text: "Keep the arrangement but pay him a bonus at year end to make up for it.",
                  quality: "poor",
                  feedback: "This keeps an unlawful arrangement in place. A bonus does not count towards the minimum wage and does not fix the excessive hours, unpaid overtime or missing leave. It may feel generous, but Bright Spark would be breaching the BCEA and the National Minimum Wage Act every month until year end.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "BCEA and minimum wage protections apply automatically and cannot be agreed away.",
                "At the time of writing, the national minimum wage is R30.23 per ordinary hour from 1 March 2026; allowances, tips and bonuses do not count towards it.",
                "Ordinary hours are limited to 45 a week, with overtime limited and paid at a premium.",
                "Give written particulars of employment when someone starts, and keep them up to date.",
                "Calling an employee a contractor does not change their legal status.",
              ],
            },
          ],
        },
        {
          id: "m4-fair-dismissal",
          title: "Fair dismissal and the CCMA",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `The **Labour Relations Act (LRA)** protects employees against unfair dismissal. A dismissal is fair only if there is a **fair reason** and the employer followed a **fair procedure**. Both are needed. A good reason with a poor process can still be found unfair, and small employers lose many CCMA cases on procedure alone.

The LRA recognises three broad categories of fair reason:

- **Misconduct**, such as theft, dishonesty, violence, serious insubordination or repeated lateness after warnings.
- **Incapacity**, either poor performance or ill health or injury.
- **Operational requirements**, meaning retrenchment for economic, technological or structural reasons.

Some dismissals are **automatically unfair**, such as dismissing someone for being pregnant, for joining a union, or for reasons that amount to unfair discrimination.

The **Code of Good Practice: Dismissal** in the LRA guides employers. For most misconduct, it expects progressive discipline (warnings before dismissal) unless the misconduct is serious enough to make continued employment intolerable.`,
            },
            {
              type: "framework",
              title: "A fair process for misconduct, scaled for a small business",
              intro: "This outlines a typical approach. Get advice from a labour law specialist for serious or unusual cases.",
              steps: [
                { name: "Have clear rules", description: "Write down your workplace rules (attendance, safety, honesty, use of company vehicles) and make sure employees know them." },
                { name: "Investigate", description: "Find out what happened. Collect evidence such as timesheets, messages, photos and witness statements before deciding anything." },
                { name: "Give notice of the allegation", description: "Tell the employee in writing what they are accused of, and when and where they can respond. Give them reasonable time to prepare and allow a fellow employee or union representative to assist." },
                { name: "Hear their side", description: "Hold a hearing (it can be informal for a small business) where the employee can answer the allegations and present evidence or explanations." },
                { name: "Decide on guilt, then on sanction", description: "Decide whether the employee broke the rule. If so, consider the seriousness, their record, length of service and any mitigating factors before choosing a warning, final warning or dismissal." },
                { name: "Communicate in writing", description: "Confirm the outcome in writing, with reasons, and tell the employee they may refer a dispute to the CCMA if they disagree." },
              ],
            },
            {
              type: "text",
              md: `**The CCMA.** An employee who believes they were unfairly dismissed can refer a dispute to the **Commission for Conciliation, Mediation and Arbitration (CCMA)**, or a bargaining council if one covers your sector. At the time of writing, an unfair dismissal dispute must be referred within **30 days** of the dismissal, and unfair discrimination disputes under the Employment Equity Act within **six months**; late referrals need condonation. The CCMA first tries conciliation, a facilitated attempt to settle. If that fails, the dispute can go to arbitration, where a commissioner decides. Remedies for an unfair dismissal can include reinstatement or compensation.

Good records are your best defence: written rules, written warnings, notes of hearings and written outcomes.`,
            },
            {
              type: "scenario",
              title: "Lwazi's lateness",
              situation: `Lwazi, one of Bright Spark's installers with three years' service, has arrived late on 9 days in the last two months, without explanation. Last Thursday he did not arrive at all for a job, and a customer cancelled a R95 000 installation. Ayesha is furious and wants to dismiss him by WhatsApp today. Lwazi has never received a written warning.`,
              question: "What should Ayesha do?",
              options: [
                {
                  text: "Dismiss him by WhatsApp today; the lost job is reason enough.",
                  quality: "poor",
                  feedback: "Ayesha may have a fair reason, but dismissing without investigating, giving notice of the allegations and hearing Lwazi's side is procedurally unfair. With no prior warnings and three years' service, a CCMA commissioner may well find the dismissal unfair.",
                },
                {
                  text: "Investigate, give Lwazi written notice of the allegations, hold a hearing where he can respond, then decide on a sanction considering his record. A final written warning may be appropriate; dismissal may be fair if the facts are serious and he has no explanation.",
                  quality: "best",
                  feedback: "Correct. This follows a fair procedure and lets Ayesha learn whether there is an explanation (for example, a family emergency or transport problem). Whatever she decides, she will have a record that shows a fair reason and a fair process.",
                },
                {
                  text: "Deduct R95 000 from his salary to recover the lost job.",
                  quality: "poor",
                  feedback: "The BCEA strictly limits deductions from pay and requires a proper process and the employee's written agreement for most deductions. A deduction of this size would be unlawful and would not resolve the conduct issue.",
                },
                {
                  text: "Ignore it to avoid conflict; good installers are hard to find.",
                  quality: "ok",
                  feedback: "Avoiding conflict leaves the problem growing, and the other installers notice. Addressing it fairly, with a warning if appropriate, is better for everyone, including Lwazi.",
                },
              ],
            },
            {
              type: "reflection",
              key: "le-m4-employment",
              prompt: "Do all your employees have written particulars of employment? Do you have written workplace rules and a disciplinary procedure? Which gap would hurt most if an employee referred a dispute to the CCMA tomorrow?",
            },
            {
              type: "takeaways",
              items: [
                "A fair dismissal needs a fair reason (misconduct, incapacity or operational requirements) and a fair procedure.",
                "For most misconduct, use progressive discipline: warnings before dismissal.",
                "Investigate, give written notice of allegations, hear the employee's side, then decide on guilt and sanction separately.",
                "At the time of writing, unfair dismissal referrals to the CCMA must be made within 30 days.",
                "Written rules, warnings and hearing records are your best defence.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4-q1",
          prompt: "A café pays a waiter R25 an hour plus tips that average R15 an hour. Using the national minimum wage at the time of writing (R30.23 per ordinary hour from 1 March 2026), is the café compliant?",
          options: [
            "Yes, because the total of R40 an hour exceeds the minimum",
            "Yes, if the waiter agreed to the arrangement",
            "Yes, because hospitality is exempt",
            "No; tips do not count towards the minimum wage, so R25 an hour is below the minimum",
          ],
          correctIndex: 3,
          explanation: "Tips, allowances and bonuses do not count towards the national minimum wage. The café must pay at least the minimum from its own wages.",
        },
        {
          id: "m4-q2",
          prompt: "An employee has worked for a business for eight months. The employer wants to end the employment for operational reasons, after a fair process. What is the minimum notice under the BCEA?",
          options: ["One week", "Two weeks, in writing", "Four weeks", "No notice is required"],
          correctIndex: 1,
          explanation: "For service of more than six months but not more than a year, the BCEA minimum notice is two weeks, given in writing. The employer may pay in lieu of notice.",
        },
        {
          id: "m4-q3",
          prompt: "A small business dismisses an employee for theft with strong evidence, but without telling him the allegation or hearing his side. What is the most likely CCMA outcome?",
          options: [
            "The dismissal is automatically fair because theft is serious",
            "The CCMA cannot hear the matter for small businesses",
            "The dismissal may be found procedurally unfair, even if the reason was fair, and compensation may be awarded",
            "The employee must repay his salary",
          ],
          correctIndex: 2,
          explanation: "Fairness requires both a fair reason and a fair procedure. A strong reason does not cure a missing procedure, and procedural unfairness can lead to compensation.",
        },
        {
          id: "m4-q4",
          prompt: "A new employee started on Monday. Which document should the employer give them under section 29 of the BCEA?",
          options: [
            "Written particulars of employment, such as job, hours, pay, leave and notice period",
            "A copy of the company's MOI",
            "A B-BBEE affidavit",
            "A POPIA consent form for marketing",
          ],
          correctIndex: 0,
          explanation: "Section 29 requires written particulars of employment when an employee starts. A well-drafted employment contract usually meets this requirement.",
        },
      ],
    },
    //  MODULE 5
    {
      id: "m5-protecting-ip",
      title: "Protecting Your Intellectual Property",
      summary:
        "How to protect your brand with trade marks, what copyright gives you automatically, who owns work done by employees and freelancers, and how to keep confidential information confidential.",
      lessons: [
        {
          id: "m5-trade-marks",
          title: "Trade marks and your brand",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Your business name, logo and slogan can become some of your most valuable assets. A **trade mark** is a sign, such as a name, logo, slogan or even a shape, that distinguishes your goods or services from other businesses'.

Three things founders often confuse:

- **A registered company name** (with CIPC's companies office) gives you a legal name for your company. It does not give you exclusive rights to use that name as a brand.
- **A domain name or social media handle** gives you that address, not exclusive rights to the name.
- **A registered trade mark** gives you the exclusive right to use the mark for the goods or services it is registered for, and the ability to stop others using the same or a confusingly similar mark for related goods or services.

In South Africa, trade marks are registered with **CIPC's trade marks office**. Applications are made per **class** of goods or services (for example, electrical installation services fall in a different class from solar panels as goods). The application is examined, may be advertised for objections, and can take a considerable time to be registered. At the time of writing, a registered trade mark lasts for **10 years** and can be renewed every 10 years indefinitely.

You can have some rights in an unregistered mark through use and reputation (for example, by bringing a claim of "passing off" against someone who misleads customers into thinking their business is yours), but these rights are harder and more expensive to prove. Registration is much stronger.

**Before you launch a brand**, search the trade mark register, CIPC's company names, and the web. Many founders spend money on signage, vehicles and websites, only to receive a letter from an attorney for an existing trade mark owner. A trade mark attorney can do a proper search and advise on the right classes.`,
            },
            {
              type: "scenario",
              title: "BrightSpark in Cape Town",
              situation: `Ayesha discovers a new Cape Town company advertising on social media as "BrightSpark Solar", with a lightning-bolt logo similar to hers. Two Gqeberha customers have already asked whether Bright Spark has opened a Cape Town branch. Bright Spark has a registered company name but has never registered a trade mark.`,
              question: "What should Ayesha do?",
              options: [
                {
                  text: "Nothing can be done because she never registered a trade mark.",
                  quality: "poor",
                  feedback: "Unregistered marks can still be protected through passing off if she can prove reputation and confusion, and the customers' questions are evidence of confusion. It is harder than enforcing a registration, but not hopeless.",
                },
                {
                  text: "Post on social media accusing the Cape Town company of stealing her brand.",
                  quality: "poor",
                  feedback: "Public accusations can expose Ayesha to a defamation claim and rarely solve the problem. A measured, private letter from an attorney is more effective.",
                },
                {
                  text: "See a trade mark attorney: check the register, apply to register Bright Spark's name and logo in the relevant classes, and consider a letter to the Cape Town company based on her reputation and evidence of confusion.",
                  quality: "best",
                  feedback: "Correct. The attorney can check whether the other company has applied for a trade mark first, file Bright Spark's own applications, and advise on a passing-off claim. Registering now protects her brand as she grows, even if this dispute is settled.",
                },
                {
                  text: "Register a new company named \"BrightSpark Solar Cape Town (Pty) Ltd\" to block them.",
                  quality: "ok",
                  feedback: "Registering a company name does not give trade mark rights and may not stop the other business trading. It spends money without addressing the real issue: protecting the brand itself.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A company name, a domain name and a trade mark are different; only a trade mark gives exclusive brand rights.",
                "Register trade marks with CIPC, in the classes covering your goods and services.",
                "At the time of writing, a registration lasts 10 years and can be renewed indefinitely.",
                "Unregistered rights exist through reputation (passing off) but are harder to enforce.",
                "Search before you invest in a brand.",
              ],
            },
          ],
        },
        {
          id: "m5-copyright-and-confidentiality",
          title: "Copyright, ownership of work and confidentiality",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `**Copyright** protects original works such as text, photographs, artwork (including logos), software, videos and music. In South Africa, copyright arises **automatically** when an original work is created in a material form. You do not need to register it (films are an exception, with an optional register). Copyright stops others copying, adapting or publishing your work without permission. It protects the expression, not the underlying idea.

**Who owns the copyright?** This is where small businesses get caught out. The general position, at the time of writing:

- Work created by an **employee in the course of their employment** under a contract of service generally belongs to the **employer**.
- Work created by a **freelancer or contractor** generally belongs to the **freelancer**, unless the parties agree otherwise. Paying for a logo, website, photographs or software does not by itself transfer the copyright to you.
- These defaults can be changed by contract. To own a freelancer's work, get a **written, signed assignment** of copyright, ideally in the agreement before the work starts.

**Confidential information.** Customer lists, pricing, supplier terms, designs and processes can be valuable even if they are not protected by copyright or registration. Protect them with:

- **Confidentiality clauses** in employment contracts and supplier agreements.
- **Non-disclosure agreements (NDAs)** before sharing sensitive information with potential partners, investors or contractors.
- **Practical controls:** limit access, label confidential documents, and remove access when people leave.
- **Restraint of trade** clauses for key employees, which must be reasonable in scope, area and duration to be enforceable. Courts will not enforce a restraint that simply stops someone earning a living without protecting a legitimate business interest.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Who owns Bright Spark's logo?",
              md: `Bright Spark's lightning-bolt logo was designed by a freelance designer for **R6 000**, paid on an invoice. There was no written agreement. Under the general position, the designer probably still owns the copyright in the logo, and Bright Spark has, at most, an implied right to use it. That matters now: Ayesha's trade mark attorney needs to know Bright Spark owns the logo before filing.

Ayesha contacts the designer, who agrees to sign a short written assignment of copyright to Bright Spark. The attorney drafts it. From now on, every freelancer agreement Bright Spark signs includes an assignment of copyright on payment.`,
            },
            {
              type: "scenario",
              title: "The departing salesperson",
              situation: `Ruan, Bright Spark's salesperson, resigns to join a competitor. In his last week, Zanele notices that he emailed the full customer list (900 past customers with contact details and system sizes) to his personal email address. His employment contract has a confidentiality clause but no restraint of trade.`,
              question: "What is the best response?",
              options: [
                {
                  text: "Do nothing; without a restraint of trade, he can take whatever he wants.",
                  quality: "poor",
                  feedback: "A restraint of trade is not the only protection. The confidentiality clause, and the general law protecting confidential information and trade secrets, apply. The customer list also contains personal information protected by POPIA.",
                },
                {
                  text: "Ask an attorney to send a letter requiring Ruan to return and delete the list and confirm in writing, relying on the confidentiality clause and the law on confidential information; consider whether this is also a POPIA security compromise; and tighten access controls.",
                  quality: "best",
                  feedback: "Correct. The confidentiality clause gives Bright Spark a clear basis to demand return and deletion, and urgent court relief is possible if he refuses and uses the list. Because personal information has gone to an unauthorised place, Ayesha should also assess her POPIA obligations as Information Officer.",
                },
                {
                  text: "Contact every customer and warn them that Ruan is dishonest.",
                  quality: "poor",
                  feedback: "Calling a former employee dishonest to customers risks a defamation claim and makes Bright Spark look unprofessional. Deal with Ruan directly and through an attorney.",
                },
                {
                  text: "Withhold his final salary until he deletes the list.",
                  quality: "poor",
                  feedback: "The instinct to protect the business is right, but withholding pay he has already earned is likely unlawful under the BCEA, puts Bright Spark in the wrong and could hand Ruan a claim. Use the legal remedies available instead: an attorney's letter and, if needed, urgent court relief.",
                },
              ],
            },
            {
              type: "reflection",
              key: "le-m5-ip",
              prompt: "List your business's most valuable brand, content and information assets. For each, do you own it (in writing, if a freelancer made it), and how is it protected? What is the first gap you will close?",
            },
            {
              type: "takeaways",
              items: [
                "Copyright arises automatically and protects expression, not ideas.",
                "Employees' work in the course of employment generally belongs to the employer; freelancers' work generally belongs to the freelancer unless assigned.",
                "Get a written, signed copyright assignment from freelancers, ideally before work starts.",
                "Protect confidential information with confidentiality clauses, NDAs, access controls and, for key staff, reasonable restraints.",
                "A data leak by a departing employee can be both a confidentiality issue and a POPIA issue.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m5-q1",
          prompt: "A start-up registers \"Kalahari Kitchens (Pty) Ltd\" with CIPC. Does this stop another business using \"Kalahari Kitchens\" as a brand for kitchen fitting?",
          options: [
            "Yes, company registration gives exclusive rights to the name in all uses",
            "Yes, but only within the same province",
            "No; a company name registration does not give trade mark rights. The start-up should consider registering a trade mark in the relevant classes",
            "No, because names can never be protected",
          ],
          correctIndex: 2,
          explanation: "A registered company name is not a trade mark. Exclusive rights to use a name as a brand come from trade mark registration (or, with more difficulty, from reputation through passing off).",
        },
        {
          id: "m5-q2",
          prompt: "A business pays a freelance photographer for product photos, with no written agreement. Who most likely owns the copyright?",
          options: [
            "The business, because it paid for the photos",
            "CIPC",
            "Nobody, because photos are not protected",
            "The photographer, unless the copyright was assigned to the business; the business should get a written assignment",
          ],
          correctIndex: 3,
          explanation: "Under the general position, work by a freelancer belongs to the freelancer unless agreed otherwise. Payment alone does not transfer copyright. A written, signed assignment fixes this.",
        },
        {
          id: "m5-q3",
          prompt: "An employer wants to stop a junior receptionist from working anywhere in South Africa in any industry for five years after she leaves. How is a court likely to view this restraint?",
          options: [
            "As unreasonable and unlikely to be enforced, because it goes far beyond protecting a legitimate business interest",
            "As fully enforceable because she signed it",
            "As enforceable only if she was paid above the minimum wage",
            "As required by the BCEA",
          ],
          correctIndex: 0,
          explanation: "Restraints must be reasonable in scope, area and duration and must protect a legitimate interest, such as confidential information or customer connections. A blanket five-year national ban on a junior employee is very unlikely to be enforced.",
        },
        {
          id: "m5-q4",
          prompt: "A software developer employed full time by a company writes code for the company's app during work hours. Who generally owns the copyright?",
          options: [
            "The developer personally",
            "The employer, because the work was made in the course of employment under a contract of service",
            "The app store where it is published",
            "Nobody, until it is registered",
          ],
          correctIndex: 1,
          explanation: "Copyright in work made by an employee in the course of employment generally belongs to the employer. Copyright arises automatically without registration.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "final-q1",
        prompt: "A plumber agrees by phone to replace a geyser for R14 000 and confirms by WhatsApp. The customer later refuses to pay, saying there was no signed contract. What is the best view?",
        options: [
          "The customer is right; without a signature there is no contract",
          "A contract was likely formed, and the WhatsApp confirmation is useful evidence of its terms",
          "A contract only exists if the plumber is VAT registered",
          "The contract is void because it was made by phone",
        ],
        correctIndex: 1,
        explanation: "Most contracts are binding without a signature. The phone agreement and WhatsApp confirmation are evidence of the agreement and its terms.",
      },
      {
        id: "final-q2",
        prompt: "A web designer's terms limit her liability to the fee paid. To give this clause the best chance of binding consumer clients, what should she do?",
        options: [
          "Put it in small print on the final invoice",
          "Mention it verbally after the project is finished",
          "Hide it in a long document so clients do not object",
          "Write it in plain language, draw it to the client's attention conspicuously and get acceptance before the work starts",
        ],
        correctIndex: 3,
        explanation: "Terms bind when agreed at the time of contracting. Under the CPA, liability limits must be in plain language and drawn to the consumer's attention before they agree.",
      },
      {
        id: "final-q3",
        prompt: "A training company holds a list of 2 000 people who downloaded a free guide, each of whom ticked a box consenting to receive marketing emails. It also wants to email 3 000 people from a list it bought. What should it do?",
        options: [
          "Email the 2 000 who consented, including its name and an opt-out in each email, and not use the bought list",
          "Email both lists, since email marketing is unregulated",
          "Email only the bought list",
          "Email neither, because POPIA bans email marketing",
        ],
        correctIndex: 0,
        explanation: "The 2 000 gave consent, so marketing to them is permitted with identification and an opt-out in every message. The bought list carries no proof of consent and should not be used for electronic marketing.",
      },
      {
        id: "final-q4",
        prompt: "A clinic's receptionist clicks a phishing link and an attacker accesses the patient booking system. What does POPIA require of the clinic?",
        options: [
          "Nothing, as long as the system is restored from backup",
          "Only an internal disciplinary hearing for the receptionist",
          "Notify the Information Regulator (through its eServices portal at the time of writing) and the affected patients as soon as reasonably possible",
          "Notify the patients only if one of them complains",
        ],
        correctIndex: 2,
        explanation: "Unauthorised access to personal information is a security compromise under section 22. The clinic must notify the Regulator and the affected data subjects as soon as reasonably possible.",
      },
      {
        id: "final-q5",
        prompt: "A homeowner's new pool pump, installed four months ago, fails under normal use. The installer's terms say \"manufacturer's warranty only\". What is the homeowner entitled to under the CPA?",
        options: [
          "Only what the manufacturer's warranty offers",
          "Nothing, because she accepted the terms",
          "Repair, replacement or refund, at her choice, from the installer as supplier",
          "A repair, only if she pays the call-out fee",
        ],
        correctIndex: 2,
        explanation: "Within six months, the consumer chooses repair, replacement or refund, and terms cannot remove this right. The supplier can then claim from its own supplier or the manufacturer.",
      },
      {
        id: "final-q6",
        prompt: "A furniture shop wants to let customers pay for a R12 000 lounge suite over 12 months at R1 150 a month. What should the owner consider first?",
        options: [
          "That this is likely a credit agreement under the NCA, requiring NCR registration and compliance, or a partnership with a registered finance provider",
          "That no law applies because furniture is not a financial product",
          "That the CPA cooling-off period automatically applies",
          "That she must register a trade mark",
        ],
        correctIndex: 0,
        explanation: "Payments over time that total R13 800 (R1 800 more than the cash price) involve a charge for deferred payment, which makes this credit under the NCA. With a nil registration threshold, she must register and comply, or use a registered finance provider.",
      },
      {
        id: "final-q7",
        prompt: "An employer pays a general worker R5 500 a month for a 45-hour week (about 195 hours a month). Using the national minimum wage at the time of writing (R30.23 per hour), what is the position?",
        options: [
          "Compliant, because R5 500 is a fair monthly wage",
          "Compliant if the worker gets a free lunch",
          "Compliant if the worker signed an agreement",
          "Not compliant: 195 hours x R30.23 is about R5 895, so the wage is below the minimum",
        ],
        correctIndex: 3,
        explanation: "195 x R30.23 = R5 894.85. R5 500 is below the minimum. Food and other allowances do not count towards the minimum wage, and the minimum cannot be agreed away.",
      },
      {
        id: "final-q8",
        prompt: "An employee with three years' service is caught on camera taking stock home without permission. What should the employer do before deciding on dismissal?",
        options: [
          "Dismiss immediately; the video is enough and no process is needed",
          "Investigate, give written notice of the allegation, hold a hearing where the employee can respond, then decide on sanction and confirm in writing",
          "Deduct the value of the stock and say nothing",
          "Wait to see if it happens again",
        ],
        correctIndex: 1,
        explanation: "Even with strong evidence, a fair procedure is required. Theft can justify dismissal, but the employee must be able to respond, and the outcome should be recorded with reasons.",
      },
      {
        id: "final-q9",
        prompt: "An employee was dismissed on 1 March and refers an unfair dismissal dispute to the CCMA on 15 May. What is the likely issue?",
        options: [
          "The referral is late (beyond 30 days), so the employee must apply for condonation",
          "There is no issue; referrals can be made at any time",
          "The CCMA only hears disputes from large employers",
          "The employer must automatically reinstate the employee",
        ],
        correctIndex: 0,
        explanation: "At the time of writing, unfair dismissal disputes must be referred within 30 days of dismissal. A late referral needs condonation, which the CCMA may or may not grant.",
      },
      {
        id: "final-q10",
        prompt: "A bakery has used the name \"Golden Crust\" locally for five years without registering a trade mark. A new national franchise applies to register \"Golden Crust\" for bakery products. What is the bakery's best step?",
        options: [
          "Change its name immediately",
          "See a trade mark attorney about opposing the application based on its prior use and reputation, and apply to register its own mark",
          "Register a new company called \"Golden Crust Bakery (Pty) Ltd\"",
          "Do nothing, because local businesses cannot be affected",
        ],
        correctIndex: 1,
        explanation: "Prior use and reputation can support an opposition to a later application and a passing-off claim. Applying to register its own mark protects the bakery going forward. A company name registration does not give trade mark rights.",
      },
      {
        id: "final-q11",
        prompt: "A business commissions a freelancer to build its online booking system and pays R40 000. A year later, it wants to sell the system to other businesses. What is the main legal risk?",
        options: [
          "None, because the business paid for the system",
          "The system must first be registered with CIPC",
          "Without a written assignment, the freelancer probably still owns the copyright, so the business may not have the right to sell or license it",
          "Software cannot be protected by copyright",
        ],
        correctIndex: 2,
        explanation: "A freelancer's work generally belongs to the freelancer unless copyright is assigned. Paying for development does not by itself give the right to sell or license the software to others.",
      },
      {
        id: "final-q12",
        prompt: "A marketing agency is about to share its client list and pricing model with a potential partner to explore a joint venture. What is the most sensible protection?",
        options: [
          "Nothing; confidentiality is implied in all business conversations",
          "A restraint of trade on the partner's employees",
          "A trade mark registration",
          "A signed non-disclosure agreement before sharing, sharing only what is needed, and checking POPIA before disclosing any personal information in the client list",
        ],
        correctIndex: 3,
        explanation: "An NDA sets clear obligations before sensitive information is shared. Sharing only what is necessary limits exposure, and client lists may contain personal information whose disclosure POPIA regulates.",
      },
    ],
  },
};

export default course;
