import type { CourseContent } from "../schema";

/*
 * VOLATILE FACTS (for professional review)
 * 1. Under the Protection of Personal Information Act (POPIA), contact details such as a
 *    person's email address and telephone number are "personal information" (s1 definition).
 *    Used to explain why bcc matters for group emails to external people.
 *    Source: https://inforegulator.org.za/popia/ and https://resourcehub.bakermckenzie.com/en/resources/global-data-and-cyber-handbook/emea/south-africa/topics/key-definitions (VERIFIED)
 * 2. POPIA section 69: unsolicited electronic direct marketing (email, SMS, messaging) needs
 *    the recipient's consent unless they are an existing customer, and each message must
 *    identify the sender and offer an opt-out. Mentioned briefly in the messaging lesson.
 *    Source: https://inforegulator.org.za/knowledge-base/category/popia/chapter-8-rights-of-data-subjects-regarding-direct-marketing-by-means-of-unsolicited-electronic-communications-directories-and-automated-decision-making/ (VERIFIED)
 * No tax rates, fees or other legal thresholds are stated. Messaging-app features are
 * described generically (no feature or pricing claims), and response-time norms are
 * presented as suggested good practice, not rules.
 *
 * Running case: Coastline Events (Pty) Ltd, a fictional Durban conference and corporate
 * events company. Founder and owner: Ayesha Patel. Account manager: Sipho Ndlovu.
 * Client: Kestrel Insurance (fictional). Contact: Ms Thandeka Zulu, Head of People.
 * Approver: Mr Johan Botha, Chief Financial Officer.
 * Event: two-day leadership conference in Umhlanga.
 *   Original quote: 120 delegates x R1 400 = R168 000 + audiovisual R16 000 = R184 000.
 *   Deposit 50% on signing = R92 000 (paid).
 *   Change: 20 extra delegates x R1 400 = R28 000. New total = R212 000.
 *   Balance invoiced on the last event day = R212 000 - R92 000 = R120 000, due in 30 days.
 *   Chased when 14 days overdue (day 44 after invoice).
 *   Declined request: free networking breakfast for 140 people x R180 = R25 200 cost.
 */

const course: CourseContent = {
  slug: "business-writing-and-email",
  description: `Most of your working day happens in writing: emails, messages, proposals, updates and quick replies on WhatsApp. Busy people decide in seconds whether to read your message properly, skim it or leave it for later, and "later" often means never. Unclear writing costs real money. Decisions are delayed, clients misunderstand quotes, invoices go unpaid and colleagues spend hours in reply-all threads working out what you actually wanted.

**Business Writing & Email** teaches you to write messages that busy people read and act on. You will learn to put the bottom line first, write subject lines that get opened, structure requests, updates and decisions so the reader knows exactly what to do, and find a tone that is professional but human across South Africa's many cultures, languages and levels of seniority. You will practise the difficult ones: saying no, chasing payment, handling complaints, apologising and delivering bad news. You will also learn the etiquette of cc, bcc and reply-all, how to use WhatsApp for business without losing your evenings, and how to proofread and use AI writing tools responsibly.

The course follows Coastline Events, a fictional Durban conference company, as its owner Ayesha Patel and account manager Sipho Ndlovu manage a client, a supplier crisis, a payment that is running late and a team that lives on WhatsApp. Every lesson includes before-and-after rewrites you can adapt immediately. It complements Executive Presence & Concise Communication, which focuses on speaking and presenting; this course is about the written word.`,
  outcomes: [
    "Write emails that put the bottom line and the ask first, so busy readers can act quickly",
    "Write specific subject lines and scannable messages that get opened and answered",
    "Structure requests, updates and decision emails so the reader knows exactly what to do and by when",
    "Adjust tone for clients, colleagues and executives, and across cultures and seniority in South African workplaces",
    "Handle difficult emails, including saying no, chasing, complaints, apologies and bad news, clearly and respectfully",
    "Apply sound etiquette for cc, bcc, reply-all, response times and business messaging apps",
    "Proofread effectively and use AI writing tools responsibly",
  ],
  audience: [
    "Professionals and managers who spend much of their day writing emails and messages",
    "Small business owners who communicate with clients, suppliers and staff in writing",
    "Early-career staff who want their written communication to be taken seriously",
    "Anyone who writes in English as a second or third language and wants to sound clear and confident",
  ],
  modules: [
    // MODULE 1
    {
      id: "m1-writing-for-skimmers",
      title: "Writing for a Reader Who Skims",
      summary:
        "Busy readers skim. This module shows you how to put the bottom line and the ask first, keep paragraphs short and write subject lines that tell the reader what the message is and what you need.",
      lessons: [
        {
          id: "m1-bottom-line-first",
          title: "Bottom line first, clear ask, short paragraphs",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Your reader is busy. They are opening your email between meetings, on a phone, in a taxi or while waiting for a file to download. Everyday experience shows that most people read the first few lines of an email properly, skim the rest and decide whether they need to act. If the important part is in paragraph four, many readers will never reach it.

The most useful habit in business writing is therefore simple: **put the bottom line first**. Start with what you want the reader to know or do, then give the background for anyone who needs it. This is the opposite of how many of us were taught to write at school, where we built up to a conclusion. In business, the conclusion comes first.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Meet Coastline Events",
              md: `**Coastline Events (Pty) Ltd** is a fictional Durban company that runs conferences and corporate events. The owner, **Ayesha Patel**, started it eight years ago and now has six permanent staff plus freelancers. **Sipho Ndlovu** is her senior account manager.

Their biggest current client is **Kestrel Insurance**, also fictional. Kestrel's Head of People, **Ms Thandeka Zulu**, has booked a two-day leadership conference in Umhlanga for 120 delegates at **R1 400 per delegate plus R16 000 for audiovisual equipment: R184 000** in total. Kestrel has paid a 50% deposit of R92 000. Spending above budget must be approved by the Chief Financial Officer, **Mr Johan Botha**. Through this course we follow the emails and messages that keep this event, and Coastline's business, on track.`,
            },
            {
              type: "text",
              md: `### Three parts of a message that gets acted on

1. **The bottom line:** in one or two sentences, what is this about and what do you need? If there is a decision or a deadline, it goes here.
2. **The essential detail:** only what the reader needs to act. Use short paragraphs, bullets or a small table.
3. **The close:** restate the ask if the message is long, and say what happens next.

Look at how Sipho's first draft to Ms Zulu changed once he applied this.`,
            },
            {
              type: "table",
              caption: "Before and after: putting the bottom line first",
              headers: ["Before", "After"],
              rows: [
                [
                  "Dear Thandeka. I hope you are well. I wanted to touch base regarding the conference. As you know we have been working with the venue on the room layouts and catering, and they have come back to us about numbers. They have a cut-off for final numbers because they need to order food and arrange staffing. We also noticed that your registration list now has more names than the original 120. Please let us know your thoughts when you have a moment.",
                  "Hi Thandeka. **Please confirm your final delegate number by Friday 14 March** so the venue can order catering. Your registration list now has 140 names, 20 more than the 120 we quoted for. Each additional delegate is R1 400, so 140 delegates would add R28 000. Could you let me know whether to plan for 120 or 140? Thanks, Sipho",
                ],
              ],
            },
            {
              type: "text",
              md: `The "after" version is shorter, yet it contains more useful information: the deadline, the reason, the number, the cost and a question that can be answered in one line. The reader does not have to work anything out.

### Make the ask unmistakable

Many emails fail not because they are long but because the reader cannot tell what is being asked. "Your thoughts?" and "Please advise" leave the reader to guess. A clear ask has three parts: **what** you need, **from whom** and **by when**.

- Weak: "Let me know about the catering."
- Clear: "Thandeka, could you choose menu A or B by Wednesday? I'll then confirm with the venue."

### Short paragraphs and white space

On a phone screen, a seven-line paragraph looks like a wall. Keep paragraphs to two to four lines, one idea each. Use bullets for lists of three or more items, and bold for the one or two things the reader must not miss. Do not bold everything, or nothing stands out.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "The five-second test",
              md: `Before sending, look at your email for five seconds, the way your reader will on their phone. Can you tell what it is about and what is being asked? If not, move the ask to the top.`,
            },
            {
              type: "scenario",
              title: "Ayesha's update to her bank manager",
              situation: `Ayesha is writing to her business banker to ask for a temporary increase in Coastline's overdraft over the busy conference season. Her draft opens with three paragraphs about the company's history, its growth over eight years and the events market in KwaZulu-Natal. The request is in the final paragraph.`,
              question: "What is the best way to restructure the email?",
              options: [
                {
                  text: "Keep the structure; the banker needs the background before the request makes sense.",
                  quality: "poor",
                  feedback:
                    "The banker may never reach the request, or may have to reread the whole email to find it. Background supports a request; it should not bury it.",
                },
                {
                  text: "Open with the request, the amount, the period and the reason in two sentences, then give brief supporting detail with the key numbers.",
                  quality: "best",
                  feedback:
                    "This lets the banker understand the ask immediately and read the supporting detail with the request in mind. Busy professionals appreciate knowing why they are reading before they read.",
                },
                {
                  text: "Cut the email to one line: \"Please increase our overdraft.\"",
                  quality: "ok",
                  feedback:
                    "The ask is now clear, but it is missing the amount, the period and the reason. The banker will have to write back for basics, which delays the decision.",
                },
                {
                  text: "Put the request in the subject line only and keep the body as it is.",
                  quality: "poor",
                  feedback:
                    "A good subject line helps, but the body should still lead with the request and its key details. Many readers skip straight to the body.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bwe-own-email",
              prompt: "Find a recent email you sent that did not get the response you wanted. Where was the ask? Rewrite the first two sentences so the bottom line comes first.",
            },
            {
              type: "takeaways",
              items: [
                "Most readers read the first few lines carefully and skim the rest, so put the bottom line first.",
                "Structure messages as bottom line, essential detail, then close with the ask and next step.",
                "A clear ask states what you need, from whom and by when.",
                "Keep paragraphs to two to four lines and use bullets and bold sparingly to help skimmers.",
              ],
            },
          ],
        },
        {
          id: "m1-subject-lines-structure",
          title: "Subject lines and scannable structure",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The subject line is the first, and sometimes the only, thing your reader sees. In a crowded inbox it decides whether your email is opened now, later or never. It is also how people find your message again weeks later when they search their inbox.

A good subject line is **specific** and, where relevant, says what you need. Think of it as a headline, not a label.`,
            },
            {
              type: "table",
              caption: "Before and after: subject lines",
              headers: ["Before", "After", "Why it is better"],
              rows: [
                ["Conference", "Kestrel conference: final delegate number needed by Fri 14 March", "Names the project, the ask and the deadline"],
                ["Quick question", "Can we move the Kestrel site visit to Tuesday 10:00?", "The question itself is the subject; can be answered from the inbox"],
                ["Update", "Kestrel conference update: venue confirmed, AV quote pending", "Gives the news, so the reader may not need to open it"],
                ["Invoice", "Invoice INV-0412 for Kestrel conference balance, R120 000, due 3 May", "Searchable, and the amount and date are clear"],
                ["URGENT!!!", "Action today: venue needs signed layout by 16:00", "Explains why it is urgent instead of shouting"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Useful subject-line prefixes",
              md: `Some teams agree on short prefixes so people can triage quickly:

- **Action:** the reader needs to do something.
- **Decision:** the reader needs to choose or approve.
- **FYI:** for information only, no action needed.
- **[Date]** or **[Project name]** for messages that will need to be found later.

Prefixes only help if everyone uses them the same way, and if "Action" is not on every email. Agree them as a team.`,
            },
            {
              type: "text",
              md: `### Make the body scannable

Once the email is open, structure helps the reader find what matters. For anything longer than a few lines:

- **Use headings or bold lead-ins** for separate topics: "**Venue:** confirmed for 2 and 3 April. **Catering:** menu choice needed. **AV:** quote attached."
- **Number your questions** so the reader can answer "1. Yes, 2. Menu B, 3. Not sure yet" without rewriting.
- **Put dates, amounts and names in full:** "Wednesday 12 March at 14:00", not "Weds afternoon".
- **One email, one topic** where possible. If you need to raise an unrelated issue, a separate email with its own subject line is easier to find and track.

### Keep threads under control

When an email thread changes topic, change the subject line (for example "Kestrel conference: catering, now confirming dietary needs"). When a thread has gone past six or seven replies with no decision, stop replying and pick up the phone, or send a fresh summary email that states where things stand.`,
            },
            {
              type: "table",
              caption: "Before and after: a scannable status email",
              headers: ["Before", "After"],
              rows: [
                [
                  "Hi all, just to update everyone, the venue has confirmed which is great, we are still waiting for the AV quote which should come tomorrow, catering wants to know the menu, and we need the dietary requirements, and also the transport company asked if pickup is from the hotel or the airport. Let me know.",
                  "Hi all. **Two things needed from Kestrel by Wednesday:** 1. Menu choice (A or B, attached). 2. Delegate dietary requirements (halaal, vegetarian, allergies). **Status:** Venue confirmed for 2 to 3 April. AV quote expected tomorrow. **Question for Thandeka:** 3. Should transport pick up from the hotel or the airport? Thanks, Sipho",
                ],
              ],
            },
            {
              type: "scenario",
              title: "The thread that will not end",
              situation: `A thread between Coastline, Kestrel and the venue about room layouts has reached 14 replies over a week. Four people are copied. Each reply adds a small change, and nobody is sure which version is current. The venue needs a final layout tomorrow.`,
              question: "What should Sipho do?",
              options: [
                {
                  text: "Reply-all again with his preferred layout and ask everyone to agree.",
                  quality: "ok",
                  feedback:
                    "It might work, but it adds a fifteenth reply to a confusing thread. People may still reply with changes to older versions.",
                },
                {
                  text: "Call Thandeka to agree the final layout, then send one new email with a clear subject line, the agreed layout attached and a request for the venue to confirm by tomorrow.",
                  quality: "best",
                  feedback:
                    "A short call resolves in minutes what the thread could not resolve in a week. A fresh email with a clear subject creates a single record of the final decision that everyone can find.",
                },
                {
                  text: "Wait for the client to make a final decision in the thread.",
                  quality: "poor",
                  feedback:
                    "The deadline is tomorrow and the thread has shown it does not produce decisions. Waiting risks the venue setting up the wrong layout.",
                },
                {
                  text: "Forward the whole thread to the venue and ask them to work out the latest version.",
                  quality: "poor",
                  feedback:
                    "This pushes Coastline's job onto a supplier and almost guarantees mistakes. The account manager should own the final, clear instruction.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Write subject lines as specific headlines that name the topic, the ask and any deadline.",
                "Use prefixes like Action, Decision and FYI only if your team applies them consistently.",
                "Make the body scannable: bold lead-ins, numbered questions, full dates and amounts, one topic per email.",
                "When a thread stops producing decisions, call, then send a fresh summary email with a clear subject.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1-q1",
          prompt: "Which opening sentence best applies bottom line first?",
          options: [
            "\"Please approve the R28 000 for 20 extra delegates by Thursday so we can confirm catering.\"",
            "\"I hope this email finds you well and that your week is going smoothly.\"",
            "\"As you may recall, we met in January to discuss the conference.\"",
            "\"There have been several developments that I would like to bring to your attention.\"",
          ],
          correctIndex: 0,
          explanation: "It states the ask, the amount, the deadline and the reason in one sentence. The others delay the point.",
        },
        {
          id: "m1-q2",
          prompt: "Which subject line is most useful for an email asking a client to choose a menu by Wednesday?",
          options: [
            "Menu",
            "Important!!",
            "Kestrel conference: please choose menu A or B by Wed 12 March",
            "Following up",
          ],
          correctIndex: 2,
          explanation: "It names the project, the action and the deadline, so the reader knows what is needed before opening it, and can find it later.",
        },
        {
          id: "m1-q3",
          prompt: "An email ends with \"Please advise.\" What is the main weakness?",
          options: [
            "It is too formal for South African business",
            "It does not say what the reader should decide or do, or by when",
            "It is too short",
            "It should be in capital letters",
          ],
          correctIndex: 1,
          explanation: "\"Please advise\" leaves the reader to guess the ask. A clear ask says what is needed, from whom and by when.",
        },
        {
          id: "m1-q4",
          prompt: "You need three separate answers from a client in one email. What is the best way to present them?",
          options: [
            "Combine them in one long sentence",
            "Send three separate emails a minute apart",
            "Put them at the end of a long paragraph of background",
            "Number the questions so the client can reply \"1. Yes, 2. B, 3. Not yet\"",
          ],
          correctIndex: 3,
          explanation: "Numbered questions are easy to spot and easy to answer, which makes a complete reply far more likely.",
        },
      ],
    },

    // MODULE 2
    {
      id: "m2-requests-updates-decisions",
      title: "Requests, Updates and Decisions",
      summary:
        "Most business emails are one of three types: asking for something, reporting progress, or asking someone to decide. This module gives you a structure for each, with before-and-after rewrites.",
      lessons: [
        {
          id: "m2-requests-and-updates",
          title: "Writing requests and updates",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Two kinds of email make up a large part of most people's inbox: **requests** (I need something from you) and **updates** (here is where things stand). Each has a simple structure that makes it easy for the reader to respond.

### Requests

A good request makes it easy to say yes. That means being specific about what you need, explaining briefly why, and removing as much effort as possible for the reader.`,
            },
            {
              type: "framework",
              title: "The four-part request",
              steps: [
                { name: "The ask", description: "What exactly you need, in the first line." },
                { name: "The reason", description: "One sentence on why, so the reader understands the priority. People are more willing to help when they know the purpose." },
                { name: "The detail", description: "Anything the reader needs to do it: attachments, links, the format you need, who else is involved." },
                { name: "The deadline and next step", description: "When you need it and what you will do once you have it. If the deadline is flexible, say so." },
              ],
            },
            {
              type: "table",
              caption: "Before and after: a request to a supplier",
              headers: ["Before", "After"],
              rows: [
                [
                  "Hi Pravesh, hope all is well. We have the Kestrel event coming up and were wondering if you could possibly send through a quote for the AV at some stage? It's a two-day thing. Thanks a lot.",
                  "Hi Pravesh. **Could you quote for AV for a two-day conference by Tuesday 11 March?** The client approves budgets on Thursday, so I need your figure before then. Details: 2 to 3 April, Umhlanga, 140 delegates in one plenary room, two breakaway rooms. We need a stage screen and projector, four handheld microphones, a lectern mic and live streaming for remote staff. The room plan is attached. Thanks, Sipho",
                ],
              ],
            },
            {
              type: "text",
              md: `The "after" version answers the questions Pravesh would otherwise have to ask: which dates, where, how many people, what equipment, by when, and why that date matters. One email instead of three.

### Updates

An update should let the reader know, in a few seconds, whether things are on track and whether they need to do anything. A useful structure is **status, progress, risks, next steps**.

- **Status:** one line: on track, at risk or off track.
- **Progress:** what has been done since the last update.
- **Risks or issues:** anything that could affect the outcome, and what you are doing about it.
- **Next steps and asks:** what happens next, and anything you need from the reader.`,
            },
            {
              type: "table",
              caption: "Before and after: a weekly client update",
              headers: ["Before", "After"],
              rows: [
                [
                  "Hi Thandeka, this week we have been very busy with your event. We met with the venue and went through everything, and we spoke to the caterers, and the AV company is busy with a quote. There was a small problem with the breakaway rooms but we think it will be fine. We also sent the invitations. Will update you next week.",
                  "Hi Thandeka. **Status: on track, one small risk.** **Done this week:** invitations sent and all 140 registrations received; catering menus received; venue walkthrough completed. **Risk:** one breakaway room is shared with another event on day 2. I have asked the venue for an alternative and will confirm by Wednesday. **Next:** AV quote due Tuesday. **Needed from you:** menu choice by Friday. Sipho",
                ],
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Updates prevent bad surprises",
              md: `A regular, honest update is one of the cheapest ways to build trust with a client or manager. People forgive problems they were warned about. They rarely forgive problems they discover for themselves. Mention a risk early, with what you are doing about it, and you will rarely have to deliver a shock.`,
            },
            {
              type: "scenario",
              title: "The update with a problem in it",
              situation: `Sipho is writing his weekly update to Thandeka. Most things are on track, but the guest speaker's flight from Johannesburg has been cancelled by the airline, and he is working on rebooking. He is fairly confident it will be resolved within a day.`,
              question: "How should he handle it in the update?",
              options: [
                {
                  text: "Leave it out. It will probably be resolved, and there is no need to worry the client.",
                  quality: "poor",
                  feedback:
                    "If the rebooking fails, Thandeka will learn that Sipho knew and said nothing. Even if it succeeds, she may hear about it from the speaker. Hiding risks damages trust far more than mentioning them.",
                },
                {
                  text: "Lead the update with \"URGENT: speaker flight cancelled\" in capitals.",
                  quality: "ok",
                  feedback:
                    "Being open is right, but this framing creates alarm about something that is being handled and is likely to be solved. Proportion matters.",
                },
                {
                  text: "Mark the status as \"on track, one risk being managed\" and briefly state the issue, what he is doing and when he will confirm.",
                  quality: "best",
                  feedback:
                    "This is honest and proportionate. Thandeka knows about the risk, knows it is in hand and knows when to expect news. She can relax, which is exactly what a good update achieves.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A good request states the ask, the reason, the detail and the deadline, and makes it easy to say yes.",
                "Answer the reader's obvious questions in the first email to avoid a chain of back-and-forth.",
                "Structure updates as status, progress, risks and next steps.",
                "Mention risks early and in proportion, with what you are doing about them.",
              ],
            },
          ],
        },
        {
          id: "m2-decisions",
          title: "Asking for decisions and making recommendations",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `A decision email asks someone, often more senior, to choose or approve something. These are the emails most likely to sit unanswered, because deciding feels like work and risk. Your job is to make the decision as easy and safe as possible: frame it clearly, give the options and their consequences, and say what you recommend.

The most common mistake is sending the decision-maker everything you know and leaving them to work out what the choice is.`,
            },
            {
              type: "framework",
              title: "The decision email",
              intro: "Use this for any email that asks someone to choose or approve.",
              steps: [
                { name: "The decision needed, and by when", description: "First line: \"I need your approval for X by Thursday.\"" },
                { name: "Your recommendation", description: "Say what you recommend and why, in one or two sentences. Decision-makers want your judgement, not just the facts." },
                { name: "The options", description: "Two or three options at most, each with its cost, benefit and risk. A small table often works best." },
                { name: "The consequence of no decision", description: "What happens if they do not decide by the deadline? This creates honest urgency." },
                { name: "How to reply", description: "Make it a one-word answer if possible: \"Reply 'approved' and I'll confirm with the venue.\"" },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Thandeka needs her CFO's approval",
              md: `Kestrel now has 140 registrations for a conference quoted at 120. The extra 20 delegates cost **20 x R1 400 = R28 000**, taking the total from R184 000 to **R212 000**. Thandeka must get approval from the CFO, Mr Botha, who is known for short replies and dislikes long emails. Sipho offers to draft the email for her to send.`,
            },
            {
              type: "table",
              caption: "Before and after: a decision email to a CFO",
              headers: ["Before", "After"],
              rows: [
                [
                  "Dear Johan. As you know we are holding the leadership conference in April. The response from managers has been very positive and more people have registered than we expected, which shows how much the leadership team values development. Coastline Events has advised that this will have cost implications. I have attached their revised quote. Please let me know your thoughts on how we should proceed.",
                  "Dear Johan. **I need your approval by Thursday for an extra R28 000 on the leadership conference**, taking the total from R184 000 to R212 000. I recommend we approve it: 140 managers have registered, 20 more than planned, and turning away senior staff would undermine the purpose of the event. **Options:** (1) Approve R28 000 for all 140 (recommended). (2) Cap at 120 and ask 20 managers to attend a later session; no extra cost, but likely complaints. **If we don't decide by Thursday,** the venue cannot guarantee catering for the extra 20. A one-word reply is fine. Regards, Thandeka",
                ],
              ],
            },
            {
              type: "text",
              md: `Mr Botha replied within an hour: "Approved." The "before" version would almost certainly have produced either silence or a reply asking "How much, and what do you recommend?"

### Recommend, do not just report

Many professionals, especially early in their careers, hesitate to recommend. They lay out the facts and leave the decision entirely to the senior person. Senior people generally prefer a recommendation they can accept, adjust or reject, because it saves them thinking time and shows that you have thought it through. You can recommend respectfully: "My recommendation is option 1, but I'm comfortable with option 2 if budget is the priority."

### Confirm decisions in writing

When a decision is made in a meeting or a phone call, send a short confirmation email: what was decided, by whom, and what happens next. This creates a record and catches misunderstandings early.

> *"Thanks for the call, Thandeka. To confirm: we'll plan for 140 delegates at the revised total of R212 000, Kestrel will send the updated purchase order by Friday, and I'll confirm numbers with the venue on Monday."*`,
            },
            {
              type: "scenario",
              title: "Ayesha's decision email to her own team",
              situation: `Ayesha needs her two senior staff to decide by Monday whether Coastline should bid for a large government conference. It would mean hiring three freelancers for two months. She has a lot of information: the tender requirements, last year's results, staff availability and a rough budget.`,
              question: "Which approach will most likely get a good decision by Monday?",
              options: [
                {
                  text: "Forward all the documents with \"Let's discuss. Thoughts?\"",
                  quality: "poor",
                  feedback:
                    "This leaves the team to work out what the decision is and what matters. With no framing, recommendation or deadline in the body, a good decision by Monday is unlikely.",
                },
                {
                  text: "Send a short email stating the decision needed by Monday, her own leaning and why, the two options with their main costs and risks, and attach the documents for anyone who wants the detail.",
                  quality: "best",
                  feedback:
                    "This frames the decision clearly while still inviting challenge. Her team can engage with the real question quickly, and the documents remain available for depth.",
                },
                {
                  text: "Decide alone and tell the team afterwards.",
                  quality: "ok",
                  feedback:
                    "As owner, she can decide alone, and sometimes should. But she has asked for their input because it affects their workload; skipping it may cost her their commitment.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bwe-decision-email",
              prompt: "Think of a decision you need from someone senior. Draft the first two sentences: the decision needed with its deadline, and your recommendation.",
            },
            {
              type: "takeaways",
              items: [
                "Start a decision email with the decision needed and the deadline.",
                "Give your recommendation, two or three options with their consequences, and what happens if no decision is made.",
                "Make the reply as easy as possible, ideally one word.",
                "Confirm verbal decisions in a short written summary.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2-q1",
          prompt: "Which element is MISSING from this request: \"Hi Lindiwe, could you send me the sales figures by Friday? Thanks.\"",
          options: [
            "A deadline",
            "A greeting",
            "A sign-off",
            "The reason and the specifics, such as which period and in what format",
          ],
          correctIndex: 3,
          explanation: "It has a deadline, greeting and sign-off, but not which figures, what format or why. Lindiwe may have to reply with questions, delaying the result.",
        },
        {
          id: "m2-q2",
          prompt: "A project is mostly on track, but a supplier delivery may slip by two days, which you are working to recover. What is the best update status line?",
          options: [
            "\"Everything is fine.\"",
            "\"On track, one risk being managed: supplier delivery may slip two days; recovery plan below.\"",
            "\"CRISIS: supplier late!\"",
            "No status line; describe everything in order and let the reader judge",
          ],
          correctIndex: 1,
          explanation: "It is honest and proportionate: the reader knows the overall position, the specific risk and that it is being handled.",
        },
        {
          id: "m2-q3",
          prompt: "Why should a decision email usually include your recommendation?",
          options: [
            "It saves the decision-maker time and shows you have thought it through; they can still choose differently",
            "It removes the need to describe the options",
            "Senior people are not allowed to decide without one",
            "It makes the email longer and more impressive",
          ],
          correctIndex: 0,
          explanation: "A clear recommendation is something the decision-maker can accept, adjust or reject. It speeds the decision without taking it away from them.",
        },
        {
          id: "m2-q4",
          prompt: "A client agrees on a call to an extra R15 000 for added scope. What should you do next?",
          options: [
            "Nothing; a verbal agreement is enough",
            "Wait for the client to email you",
            "Send a short email confirming what was agreed, the new total and the next steps",
            "Invoice the R15 000 immediately without explanation",
          ],
          correctIndex: 2,
          explanation: "A written confirmation creates a record of the decision and catches misunderstandings before they reach the invoice.",
        },
      ],
    },

    // MODULE 3
    {
      id: "m3-tone-and-audience",
      title: "Tone and Audience",
      summary:
        "How to sound professional but human, adjust for South Africa's mix of cultures, languages and seniority, and change your approach when writing to clients, colleagues and executives.",
      lessons: [
        {
          id: "m3-professional-but-human",
          title: "Professional but human: tone in South African workplaces",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Tone is how your message *feels* to the reader. The same request can come across as respectful, cold, desperate or rude, depending on a few word choices. In writing, the reader cannot see your face or hear your voice, so they fill the gap with assumptions, and under pressure they often assume the worst.

The goal for most business writing is **professional but human**: clear and respectful, without being stiff, robotic or overly casual.`,
            },
            {
              type: "table",
              caption: "Before and after: finding the right tone",
              headers: ["Too stiff", "Too casual", "Professional but human"],
              rows: [
                ["\"Kindly be advised that the aforementioned documentation remains outstanding.\"", "\"Hey!! Still waiting on those docs lol\"", "\"Hi Thandeka, just a reminder that we still need the delegate list. Could you send it by Thursday?\""],
                ["\"Your correspondence of the 4th instant refers.\"", "\"Got ur msg\"", "\"Thanks for your email of 4 March.\""],
                ["\"It is regretted that the request cannot be acceded to.\"", "\"Nope, can't do that sorry\"", "\"Unfortunately we can't add the breakfast at no charge, but here is an option that could work.\""],
              ],
            },
            {
              type: "text",
              md: `### Tone across cultures and seniority

South African workplaces bring together people of many cultures and home languages, and many colleagues write in English as a second or third language. That is a strength, but it means "normal" tone varies more than you might expect. A few practical guidelines help:

- **Greetings matter.** In many South African workplaces, launching straight into a request without a greeting can feel abrupt or disrespectful, especially to older or more senior colleagues. A short "Good morning, Mr Dlamini" or "Hi Thandeka, I hope your week is going well" costs a few words. Bottom line first still applies: the ask comes immediately after the greeting, not three paragraphs later.
- **Titles and names.** When writing to someone senior, older or outside your organisation for the first time, use their title and surname ("Dear Mr Botha", "Dear Dr Naidoo", "Dear Mrs Mahlangu") until they sign off with their first name or invite you to use it. Then follow their lead.
- **Spell names correctly.** Check the spelling of every name, including accents and capitalisation. Misspelling someone's name signals carelessness, and it can feel disrespectful.
- **Plain English helps everyone.** Short sentences, common words and no idioms ("let's not boil the ocean", "touch base offline") are easier for readers working in a second language, and for everyone reading on a phone.
- **Avoid sarcasm and humour that relies on shared culture.** It rarely survives the trip into writing, and it travels poorly across backgrounds.
- **Be careful with directness.** Some readers value very direct writing; others read it as rude. A useful middle ground is direct about the *content* (the ask, the deadline) and warm in the *framing* (greeting, thanks, acknowledgement).`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Softeners: helpful in small doses",
              md: `Words like "please", "could you", "thanks" and "I'd appreciate" soften a request without hiding it. Overused softeners do the opposite: "I was just wondering if you might possibly be able to..." sounds unsure and buries the ask. One or two per message is usually enough.`,
            },
            {
              type: "text",
              md: `### Words that change the tone

Some small phrases carry more weight than writers intend:

| Phrase | How it can land | Try instead |
|---|---|---|
| "As per my previous email" | "You didn't read what I wrote." | "As mentioned on Tuesday, ..." or simply restate the point |
| "Please be reminded" | Cold, like a notice | "Just a reminder that..." |
| "ASAP" | Vague and pressured | A specific date and time |
| "Noted." | Curt, possibly annoyed | "Thanks, noted. I'll update the list." |
| "Why didn't you...?" | Accusing | "Could you help me understand what happened with...?" |

### Writing in a second language

If English is not your first language, you do not need sophisticated vocabulary to write well. Busy readers prefer plain, simple English. Short sentences, one idea each, are not a weakness; they are exactly what this course recommends for everyone. Use a spelling and grammar checker, read important emails aloud before sending, and ask a trusted colleague to check high-stakes messages.`,
            },
            {
              type: "scenario",
              title: "The new colleague's email",
              situation: `Coastline has a new events coordinator, Lwazi, who is quiet and works hard. Ayesha notices that his emails to the venue manager, an older man named Mr Govender, say only things like "Send the floor plan today." Mr Govender has mentioned to Ayesha that "your new guy is a bit abrupt."`,
              question: "What is the most helpful thing for Ayesha to do?",
              options: [
                {
                  text: "Tell Lwazi his emails are rude and he must be more polite.",
                  quality: "poor",
                  feedback:
                    "Calling him rude is likely to hurt and does not help him improve. He may simply be writing efficiently, as many people are taught to do. Specific guidance works better than labels.",
                },
                {
                  text: "Show Lwazi one of his emails and a rewritten version with a greeting, the same clear ask and a thank-you, and explain that with senior external contacts, a little warmth goes a long way.",
                  quality: "best",
                  feedback:
                    "A concrete before-and-after is easy to learn from, keeps his clarity (which is a strength) and adds the warmth Mr Govender expects. It treats the issue as a skill to learn, not a character flaw.",
                },
                {
                  text: "Take over all communication with Mr Govender herself.",
                  quality: "ok",
                  feedback:
                    "This solves the immediate relationship issue but adds to Ayesha's workload and gives Lwazi no chance to develop. It is a short-term fix.",
                },
                {
                  text: "Do nothing; Mr Govender will get used to it.",
                  quality: "poor",
                  feedback:
                    "Suppliers who feel disrespected may be less willing to go the extra mile when Coastline needs a favour. A small adjustment now protects an important relationship.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Aim for professional but human: clear, respectful and warm, without stiffness or slang.",
                "Use a short greeting and correct titles and names; then get straight to the ask.",
                "Plain English and short sentences help everyone, especially readers in a second language.",
                "Watch for small phrases (\"as per my previous email\", \"ASAP\", \"noted\") that sound colder than you intend.",
              ],
            },
          ],
        },
        {
          id: "m3-clients-colleagues-executives",
          title: "Writing to clients, colleagues and executives",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `The principles stay the same for every reader: bottom line first, clear ask, short paragraphs, respectful tone. What changes is **what the reader cares about**, how much detail they want and how formal you should be. Before writing anything important, ask: *Who is reading this, what do they care about, and what do I need them to do?*`,
            },
            {
              type: "table",
              caption: "Adjusting for three common audiences",
              headers: ["", "Clients", "Colleagues", "Executives"],
              rows: [
                ["What they care about", "Their outcome, their budget, feeling looked after", "Getting their part done, clarity on who does what", "Impact on results, risk, decisions needed"],
                ["Level of detail", "Enough to feel confident; no internal workings", "Practical detail they need to act", "Very little; the conclusion and the number"],
                ["Formality", "Polite and warm; formal at first", "Friendly and direct", "Concise and respectful"],
                ["Common mistake", "Sharing internal problems or blaming suppliers", "Vague ownership (\"someone should...\")", "Long background before the point"],
                ["Good closing", "\"Please let me know if you'd like to discuss.\"", "\"Can you own the AV and I'll handle catering?\"", "\"Recommendation: approve. A one-word reply is fine.\""],
              ],
            },
            {
              type: "text",
              md: `### Clients

Clients want to know their outcome is in safe hands. Write in terms of *their* event, *their* budget and *their* deadline. Do not pass your internal problems on to them ("our freelancer let us down"); tell them what you are doing to make sure their outcome is protected. Keep a record of every agreement in writing, because a client relationship is also a commercial one.

### Colleagues

With colleagues, clarity about **who does what by when** matters most. Many internal emails fail because ownership is vague: "We need to sort out the transport" means nobody will. Name the person: "Lwazi, could you confirm transport by Wednesday?"

### Executives

Executives, and owners of businesses you sell to, often read on a phone between meetings. Give them the conclusion and the number, then stop. If they want more detail, they will ask, and you can attach it. A useful rule is that the first three lines should be enough for the executive to act without reading further.`,
            },
            {
              type: "table",
              caption: "Before and after: the same news for three readers (the venue has moved the day-2 breakaway rooms)",
              headers: ["Reader", "Message"],
              rows: [
                ["Client (Thandeka)", "\"Hi Thandeka. Good news on the breakaway rooms: the venue has given us two rooms of the same size on the first floor for day 2, so your sessions are unaffected. I've updated the programme (attached). No action needed from you.\""],
                ["Colleague (Lwazi)", "\"Lwazi, day-2 breakaways have moved to rooms 1.3 and 1.4. Please update the signage order and the delegate app by Thursday, and let the AV team know. Thanks.\""],
                ["Executive (Ayesha, as owner)", "\"Ayesha, FYI: venue moved Kestrel's day-2 breakaways to the first floor at no cost. Client informed and happy. No action needed.\""],
              ],
            },
            {
              type: "scenario",
              title: "Explaining a delay to a client",
              situation: `The printing company has delivered Kestrel's conference workbooks with the wrong logo. Reprints will be ready two days before the event, which is still in time, but Thandeka had hoped to review them a week ahead. Sipho is annoyed with the printer.`,
              question: "Which email to Thandeka strikes the right note?",
              options: [
                {
                  text: "\"Unfortunately our useless printer messed up your workbooks, so they'll be late. Sorry, it's out of our hands.\"",
                  quality: "poor",
                  feedback:
                    "Blaming a supplier makes Coastline look as if it is not in control, and \"out of our hands\" is exactly what a client does not want to hear. The client contracted Coastline, not the printer.",
                },
                {
                  text: "\"Hi Thandeka. The workbooks will now arrive on 31 March, two days before the event, rather than next week, because of a printing error we caught on the proofs. I'll send you a PDF today so you can review the content now, and I'll personally check the printed copies on arrival. Apologies for the change.\"",
                  quality: "best",
                  feedback:
                    "It gives the new date first, owns the problem without blaming, offers a practical way for Thandeka to review on time, and apologises briefly. The client feels looked after.",
                },
                {
                  text: "Say nothing; the workbooks will still arrive before the event.",
                  quality: "poor",
                  feedback:
                    "Thandeka expected to review them a week ahead. If she asks and learns of the problem only then, trust suffers. Short, early notice is better.",
                },
                {
                  text: "Send a detailed account of everything that went wrong at the printer, with copies of the emails.",
                  quality: "ok",
                  feedback:
                    "Transparency is good, but the client does not need the internal story. She needs the new date and a solution. Too much detail can also read as making excuses.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Before writing, ask who is reading, what they care about and what you need them to do.",
                "Clients want reassurance about their outcome; do not pass on internal problems or blame suppliers.",
                "Colleagues need clear ownership: name who does what by when.",
                "Executives need the conclusion and the number in the first three lines.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3-q1",
          prompt: "You are emailing a senior external contact, Dr Mahlangu, for the first time. Which opening is most appropriate?",
          options: [
            "\"Hey Doc,\"",
            "No greeting; start with the request",
            "\"Dear Dr Mahlangu, thank you for taking my call yesterday. I'm writing to confirm...\"",
            "\"To whom it may concern,\"",
          ],
          correctIndex: 2,
          explanation: "A first contact with a senior external person calls for title and surname, a brief courtesy and then the purpose. Follow their lead once they reply.",
        },
        {
          id: "m3-q2",
          prompt: "Which rewrite of \"As per my previous email, the report is overdue\" is most professional but human?",
          options: [
            "\"Hi Nadia, a reminder that we still need the report. Could you send it by 15:00 tomorrow?\"",
            "\"Please be reminded that the report remains outstanding.\"",
            "\"Report??\"",
            "\"I have now asked three times.\"",
          ],
          correctIndex: 0,
          explanation: "It is direct about the content (the report, the deadline) and warm in framing, without the implied accusation of \"as per my previous email\".",
        },
        {
          id: "m3-q3",
          prompt: "An internal email says, \"We need to get the transport sorted before Friday.\" What is the main weakness?",
          options: [
            "It is too formal",
            "It mentions a deadline",
            "It is too short to be useful",
            "Nobody is named as responsible, so it may not get done",
          ],
          correctIndex: 3,
          explanation: "Vague ownership is the most common failure in emails to colleagues. Name the person responsible: \"Lwazi, could you confirm transport by Friday?\"",
        },
        {
          id: "m3-q4",
          prompt: "What should an email to a busy executive about a supplier problem that has been fully resolved look like?",
          options: [
            "A detailed timeline of what went wrong, with attachments",
            "A two-line FYI: what happened, that it is resolved and that no action is needed",
            "No email at all, ever",
            "A request for a meeting to discuss it",
          ],
          correctIndex: 1,
          explanation: "Executives need the conclusion. A brief FYI keeps them informed without taking their time; detail can be offered if they ask.",
        },
      ],
    },

    // MODULE 4
    {
      id: "m4-difficult-emails",
      title: "Difficult Emails",
      summary:
        "How to say no, deliver bad news, chase late payment or overdue work, respond to complaints and apologise, clearly and respectfully, without damaging the relationship.",
      lessons: [
        {
          id: "m4-saying-no-bad-news",
          title: "Saying no and delivering bad news",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `Difficult emails are the ones we delay, rewrite five times and then send late at night. They are also where good writing pays off most, because a badly worded no or a confusing piece of bad news can damage a relationship that took years to build.

Two common mistakes pull in opposite directions. Some writers **bury the bad news** under so much softening that the reader is not sure what was said. Others are **blunt to the point of coldness**, which feels like a slammed door. The aim is clarity with care.`,
            },
            {
              type: "framework",
              title: "A structure for saying no",
              steps: [
                { name: "Acknowledge", description: "Thank them or show you understand the request: \"Thanks for asking about adding a breakfast session.\"" },
                { name: "Say no clearly", description: "Early, in plain words: \"Unfortunately we can't include it at no charge.\" Do not make the reader search for it." },
                { name: "Give a brief reason", description: "One honest sentence. Long justifications sound defensive and invite argument." },
                { name: "Offer an alternative if you can", description: "What you can do instead. This turns a closed door into a conversation." },
                { name: "Close warmly", description: "Keep the relationship intact: \"Happy to talk it through if helpful.\"" },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Kestrel asks for something free",
              md: `A week before the event, Thandeka asks whether Coastline could "add a networking breakfast on day 2, as a gesture of goodwill." Breakfast for 140 people would cost Coastline about **R180 per person, or R25 200**, on an event where the total fee is R212 000. Ayesha cannot absorb that cost, but she wants to keep Kestrel happy.`,
            },
            {
              type: "table",
              caption: "Before and after: saying no to a client",
              headers: ["Before", "After"],
              rows: [
                [
                  "Hi Thandeka, thanks so much for your email, we really appreciate working with Kestrel and we always try to go the extra mile for our clients, as you know. We have looked into the breakfast and there are a number of factors including catering costs, venue access times and staffing which we have had to consider very carefully, and while we would love to help, it may be difficult for us to do this on this occasion, unless there is some flexibility, perhaps. Let us know.",
                  "Hi Thandeka. Thanks for suggesting a networking breakfast; it's a great idea for day 2. Unfortunately we can't include it at no charge, as catering for 140 would cost about R25 200. **Two options that could work:** (1) A full networking breakfast at cost, R25 200, with no Coastline fee added. (2) Extend the day-2 morning tea by 30 minutes as a networking session, which we can do at no charge. Let me know which you prefer and I'll arrange it. Ayesha",
                ],
              ],
            },
            {
              type: "text",
              md: `The "before" version is so soft that Thandeka cannot tell whether the answer is yes, no or maybe, and "unless there is some flexibility" invites her to push. The "after" version says no in the second sentence, gives one reason, and offers two genuine alternatives, one of them free. Thandeka chose the extended tea.

### Delivering bad news

Bad news follows a similar pattern, with one rule above all: **tell people early**. Bad news rarely improves with age, and people are far more understanding when they hear it from you first, with a plan.

1. **State the news plainly** in the first lines. Do not open with small talk that makes the reader feel misled when the news arrives.
2. **Explain the impact** on them, specifically.
3. **Say what you are doing about it** and what options they have.
4. **Take responsibility** for your part, without over-apologising or blaming others.
5. **Say when you will update them next.**`,
            },
            {
              type: "table",
              caption: "Before and after: bad news to a client",
              headers: ["Before", "After"],
              rows: [
                [
                  "Hi Thandeka, hope you're having a good week! Just wanted to let you know about a few small changes on our side. The venue has had some maintenance issues which they have been dealing with and unfortunately one of them affects the main hall on day 2. We are looking into it.",
                  "Hi Thandeka. **The venue has told us the main hall is unavailable on day 2 (3 April)** because of urgent air-conditioning repairs. Day 1 is unaffected. The venue has offered the Coral Room, which seats 150 in the same layout and is on the same floor, at no extra cost to you. I viewed it this morning and I'm comfortable it will work well; photos attached. Could we have a quick call today or tomorrow to confirm you're happy? I'll then update the programme and signage. Sipho",
                ],
              ],
            },
            {
              type: "scenario",
              title: "When to send the bad news",
              situation: `On a Wednesday afternoon, Sipho learns that the keynote speaker for the Kestrel conference may have to withdraw because of a family emergency. The speaker's agent will confirm by Friday. Sipho is already working on two possible replacements.`,
              question: "What should Sipho do?",
              options: [
                {
                  text: "Wait until Friday, when he knows for certain, so he does not worry the client unnecessarily.",
                  quality: "ok",
                  feedback:
                    "This is understandable, and it avoids a false alarm. But if the speaker withdraws, Thandeka loses two days she could have used to brief her executives or input into the replacement choice.",
                },
                {
                  text: "Email Thandeka today: explain that the speaker may withdraw and why, that the agent will confirm by Friday, and that he is lining up two replacements she can review, and offer to call.",
                  quality: "best",
                  feedback:
                    "Early, calm and with a plan. Thandeka hears it from Coastline first, can prepare her stakeholders and can have a say in the replacement. If the speaker stays, a short follow-up closes the matter.",
                },
                {
                  text: "Quietly book a replacement speaker and tell Thandeka only if the original withdraws.",
                  quality: "poor",
                  feedback:
                    "Choosing a keynote speaker for the client without telling her is a serious overstep. The speaker matters to Kestrel's leadership team; the client must be involved.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bwe-saying-no",
              prompt: "Think of a request you need to decline. Write the first two sentences: acknowledge, then a clear no. What alternative could you offer?",
            },
            {
              type: "takeaways",
              items: [
                "Say no clearly and early: acknowledge, decline, give one reason, offer an alternative, close warmly.",
                "Over-softened refusals confuse the reader and invite them to push.",
                "Deliver bad news early, plainly and with a plan: the news, the impact, what you are doing, your next update.",
                "Take responsibility for your part without blaming suppliers or colleagues.",
              ],
            },
          ],
        },
        {
          id: "m4-chasing-complaints-apologies",
          title: "Chasing, complaints and apologies",
          minutes: 14,
          blocks: [
            {
              type: "text",
              md: `### Chasing

Chasing is uncomfortable, whether you are following up overdue work, a missing approval or an unpaid invoice. Many people either avoid it or let frustration leak into their tone. Neither helps. A good chase is **polite, specific and escalating in clarity, not in emotion**.

After the conference, Coastline invoiced Kestrel for the balance: **R212 000 total, less the R92 000 deposit, which leaves R120 000**, due 30 days from invoice. On day 44, the payment is 14 days overdue. For a business of Coastline's size, R120 000 is a large part of a month's cash flow.`,
            },
            {
              type: "table",
              caption: "A polite but escalating sequence for an overdue invoice",
              headers: ["When", "Tone", "Example"],
              rows: [
                ["A few days before due", "Friendly reminder", "\"Hi Thandeka, a quick reminder that invoice INV-0412 for R120 000 is due on 3 May. Please let me know if you need anything from us to process it.\""],
                ["A few days after due", "Polite, specific", "\"Hi Thandeka, invoice INV-0412 for R120 000 was due on 3 May and we haven't yet received payment. Could you let me know when it's scheduled? Copy attached.\""],
                ["Two weeks overdue", "Clear, still courteous; widen the circle", "\"Dear Thandeka, INV-0412 for R120 000 is now 14 days overdue. Could you confirm a payment date by Friday? I've copied Kestrel's accounts payable team in case the invoice needs to be loaded or a purchase order matched.\""],
                ["Further delay", "Firm and factual, by phone and in writing", "A call to Thandeka and accounts payable, followed by an email confirming what was agreed. Refer to the payment terms in the signed agreement."],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Make it easy to pay",
              md: `Many late payments are administrative, not deliberate: a missing purchase order number, an invoice sent to the wrong person, a supplier not loaded on the system. Every chase should include the invoice number, amount, due date and a copy of the invoice, and ask whether anything is missing. See Getting Paid: Working Capital for collection processes.`,
            },
            {
              type: "text",
              md: `### Responding to complaints

When someone complains, they want three things: to be heard, to have the problem fixed and to feel that it will not happen again. A good response does all three, quickly.

After the conference, a Kestrel delegate emailed Thandeka, copying Coastline, to say that the halaal and vegetarian meals at lunch on day 1 were not labelled, and she had had to ask three staff members before finding out what she could eat. Thandeka forwarded it to Ayesha with one line: "Please can you respond to this?"`,
            },
            {
              type: "framework",
              title: "Responding to a complaint",
              steps: [
                { name: "Respond quickly", description: "Within a working day if you can, even if only to acknowledge and say when you will reply in full." },
                { name: "Thank and acknowledge", description: "Thank them for raising it and show you understand the impact on them, in specific terms." },
                { name: "Take ownership", description: "Do not argue, minimise or blame others. If you got it wrong, say so." },
                { name: "Say what you have done or will do", description: "The fix for this person, if possible, and the change that prevents a repeat." },
                { name: "Close with an open door", description: "Give a name and a way to reach you." },
              ],
            },
            {
              type: "text",
              md: `### Apologising well

An apology in writing should be **specific, brief and sincere**, and it should not be followed by "but". Compare the apologies below.`,
            },
            {
              type: "table",
              caption: "Before and after: apologies",
              headers: ["Weak apology", "Why it fails", "Better"],
              rows: [
                ["\"We apologise for any inconvenience caused.\"", "Generic; sounds like a template; \"any\" implies there may not have been any", "\"I'm sorry the day-1 lunch wasn't labelled. You shouldn't have had to ask three people what you could eat.\""],
                ["\"Sorry if you felt the labelling was unclear.\"", "Puts the problem on the reader's feelings", "\"The meals were not labelled, and that was our mistake.\""],
                ["\"Sorry, but the caterer was very busy.\"", "\"But\" cancels the apology and blames someone else", "\"I'm sorry. We've now made labelling of every dish part of our standard catering checklist.\""],
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Ayesha's reply to the delegate",
              md: `> *Dear Ms Moodley*
>
> *Thank you for letting us know about lunch on day 1. I'm sorry the halaal and vegetarian meals weren't labelled. You should have been able to see at a glance what you could eat, and having to ask three people was not the experience we want any guest to have.*
>
> *This was our responsibility. From our next event, every dish will carry a printed label with dietary information, and our floor manager will check the buffet before service.*
>
> *Thank you again for raising it. If you'd like to discuss it, you're welcome to reach me directly on this email.*
>
> *Kind regards, Ayesha Patel, Owner, Coastline Events*

She copied Thandeka, so the client could see the issue had been handled personally and quickly.`,
            },
            {
              type: "scenario",
              title: "The angry email",
              situation: `A different client, a school governing body, sends Ayesha an angry email in capitals after a prize-giving evening: the sound system cut out twice during speeches. Some of the email is unfair; it also accuses Coastline of "not caring at all". Ayesha's first draft response defends her team point by point, explaining that the venue's power supply caused the faults.`,
              question: "What should Ayesha do?",
              options: [
                {
                  text: "Send the point-by-point defence; the facts are on her side.",
                  quality: "poor",
                  feedback:
                    "Even if the venue's power caused the faults, the client experienced the failure at Coastline's event. A defensive reply will escalate the conflict and lose the client.",
                },
                {
                  text: "Wait until she is calm, then acknowledge the impact on the evening, apologise for the disruption, explain briefly what caused it and what Coastline will do differently (such as a backup power unit), and offer to call.",
                  quality: "best",
                  feedback:
                    "This responds to the client's real experience, takes ownership of the outcome, gives the cause briefly without making it an excuse, and shows a concrete change. Offering a call moves a heated exchange to a better channel.",
                },
                {
                  text: "Ignore the email; angry clients usually calm down.",
                  quality: "poor",
                  feedback:
                    "Silence confirms the accusation that Coastline does not care. Complaints that are handled well often produce more loyal clients than those who never complained.",
                },
                {
                  text: "Reply with a short, generic apology for any inconvenience.",
                  quality: "ok",
                  feedback:
                    "It is better than a defensive reply, but a template apology will feel dismissive to an angry client. Specific acknowledgement and a concrete change are what rebuild trust.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Chase politely and specifically, escalating clarity rather than emotion; always include the invoice number, amount, due date and a copy.",
                "Respond to complaints quickly: thank, acknowledge the impact, take ownership, fix, and leave the door open.",
                "Good apologies are specific, brief and sincere, with no \"but\" and no \"if you felt\".",
                "Never send a reply while angry; draft, wait, then edit.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4-q1",
          prompt: "Which apology is strongest?",
          options: [
            "\"We apologise for any inconvenience caused.\"",
            "\"I'm sorry the delivery arrived two days late. That held up your opening, and we've now added a second courier to prevent it happening again.\"",
            "\"Sorry if you were unhappy with the delivery.\"",
            "\"Sorry, but the courier was late.\"",
          ],
          correctIndex: 1,
          explanation: "It names the specific problem and its impact, takes responsibility and gives a concrete change. The others are generic, conditional or blame someone else.",
        },
        {
          id: "m4-q2",
          prompt: "A client's R45 000 invoice is 10 days overdue. Which chase is best?",
          options: [
            "\"Where is our money?\"",
            "\"Just checking in!\"",
            "\"As per our previous emails, payment is long overdue.\"",
            "\"Hi Pieter, invoice INV-0388 for R45 000 was due on 3 May and we haven't received payment yet. Could you let me know when it's scheduled? Copy attached; please tell me if anything is missing.\"",
          ],
          correctIndex: 3,
          explanation: "It is polite, specific (number, amount, due date), includes the invoice and invites the reader to flag any administrative problem, the most common cause of late payment.",
        },
        {
          id: "m4-q3",
          prompt: "In a refusal email, where should the \"no\" usually appear?",
          options: [
            "In the final paragraph, after all the reasons",
            "Only in the subject line",
            "Early, straight after a brief acknowledgement",
            "Nowhere; imply it so the reader works it out",
          ],
          correctIndex: 2,
          explanation: "A clear no early on prevents confusion. Reasons and alternatives follow. Burying or implying it invites the reader to push or to misunderstand.",
        },
        {
          id: "m4-q4",
          prompt: "You learn of a problem that will affect a client's project, but you are not yet sure how serious it will be. What is generally best?",
          options: [
            "Tell the client early, explain what you know and do not know, what you are doing and when you will update them",
            "Wait until you know everything",
            "Tell the client only if it becomes serious",
            "Tell your colleagues but not the client",
          ],
          correctIndex: 0,
          explanation: "Early, calm news with a plan lets the client prepare and keeps trust. Delaying risks them hearing it elsewhere or losing time to respond.",
        },
      ],
    },

    // MODULE 5
    {
      id: "m5-channels-etiquette",
      title: "Etiquette, Messaging Apps and Getting It Right",
      summary:
        "The etiquette of cc, bcc, reply-all and response times; using WhatsApp and other messaging apps for business with sensible boundaries; and proofreading and using AI writing tools responsibly.",
      lessons: [
        {
          id: "m5-email-etiquette",
          title: "Email etiquette: cc, bcc, reply-all and response times",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Etiquette sounds old-fashioned, but in email it has a practical purpose: it decides who sees what, who is expected to act and how quickly. Getting it wrong wastes people's time, causes confusion about responsibility and can create real privacy problems.`,
            },
            {
              type: "table",
              caption: "To, cc and bcc: who goes where",
              headers: ["Field", "Use it for", "Watch out for"],
              rows: [
                ["To", "People who need to act or reply", "If several people are in To, name who does what in the body"],
                ["Cc", "People who need to know but not act", "Copying managers by default can feel like a threat (\"I'm telling on you\") or a lack of confidence"],
                ["Bcc", "Sending to a group of external people who should not see each other's addresses; quietly copying your own records", "Never use bcc to secretly include someone in a sensitive conversation; if they reply-all, the secret is out"],
              ],
            },
            {
              type: "callout",
              variant: "warning",
              title: "Email addresses are personal information",
              md: `Under the Protection of Personal Information Act (POPIA), contact details such as a person's email address are personal information. Sending one email to a long list of clients or delegates with every address visible in To or Cc can expose that information to everyone on the list. Use bcc, or a proper mailing tool, for group emails to external people. This is general guidance, not legal advice; check your organisation's privacy policy or ask a legal adviser if you are unsure.`,
            },
            {
              type: "text",
              md: `### Reply-all

Before you click reply-all, ask: *Does every person on this thread need to read my reply?* "Thanks!" or "Noted" to 25 people creates 25 interruptions. On the other hand, removing someone from a thread where a decision is being made can leave them out of the loop. If you take people off a thread, say so: "Moving Lwazi and Pravesh to bcc to spare their inboxes."

### Forwarding

Before forwarding a thread, read all of it. Long threads often contain comments not meant for the new reader, such as internal pricing, frank remarks about a client or personal details. Add a line at the top explaining why you are forwarding and what you need.

### Response times

There is no universal rule, but many organisations work to norms like these. Agree what works in your team and with key clients.`,
            },
            {
              type: "table",
              caption: "Suggested response-time norms (adapt to your organisation)",
              headers: ["Type of message", "Suggested response"],
              rows: [
                ["Client or customer email", "Within one working day, even if only to acknowledge and say when you will reply fully"],
                ["Colleague request", "Within one to two working days, or sooner if a deadline is close"],
                ["Genuinely urgent issue", "Phone or a direct call, not email"],
                ["Email outside working hours", "Usually the next working day; do not expect others to reply out of hours"],
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "The holding reply",
              md: `If you cannot answer fully, acknowledge quickly: "Thanks, Thandeka. I'm checking with the venue and will come back to you by 14:00 tomorrow." A holding reply with a specific time is far better than silence, as long as you keep the promise.`,
            },
            {
              type: "scenario",
              title: "The group email",
              situation: `Lwazi is sending joining instructions to all 140 Kestrel delegates, whose addresses Kestrel provided. He has put all 140 addresses in the To field so that "everyone feels included".`,
              question: "What should he do instead?",
              options: [
                {
                  text: "Put the addresses in Cc instead of To.",
                  quality: "poor",
                  feedback:
                    "Cc is just as visible as To. Every delegate would still see every other delegate's email address, and any reply-all would go to 140 people.",
                },
                {
                  text: "Use bcc (or a mailing tool), put Coastline's own address in To, and explain in the email who to contact with questions.",
                  quality: "best",
                  feedback:
                    "This protects delegates' personal information, prevents reply-all storms and gives people a clear contact point. It is good practice and consistent with POPIA.",
                },
                {
                  text: "Send it as planned; they all work for the same company anyway.",
                  quality: "poor",
                  feedback:
                    "This exposes all 140 addresses exactly as the Cc option does. Kestrel gave Coastline the list to send joining instructions, not to share each delegate's address with everyone else, and some may be personal addresses. Disclosing them without need is a POPIA risk, and the reply-all risk remains. Use Bcc or a mailing tool.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "To is for people who act; cc is for people who need to know; bcc is for group emails to external people and your own records.",
                "Email addresses are personal information under POPIA; protect them in group emails.",
                "Think before reply-all, and read the whole thread before forwarding it.",
                "Agree response-time norms, and use a holding reply with a specific time when you cannot answer fully.",
              ],
            },
          ],
        },
        {
          id: "m5-messaging-apps",
          title: "WhatsApp and messaging apps for business, with boundaries",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `In South Africa, WhatsApp is often where business really happens: client queries, supplier updates, team coordination and quick approvals. It is fast and almost everyone uses it. It also blurs the line between work and personal life, makes important decisions hard to find later and can create misunderstandings, because messages tend to be shorter and more casual than email.

The answer is not to avoid messaging apps, but to use them deliberately.`,
            },
            {
              type: "table",
              caption: "Which channel for which message?",
              headers: ["Use a messaging app for", "Use email (or a document) for"],
              rows: [
                ["Quick coordination on the day: \"Running 10 minutes late\", \"Delivery is at the loading bay\"", "Agreements, quotes, prices, contract changes and approvals"],
                ["Simple questions with short answers", "Anything someone will need to find again in a month"],
                ["Reminders and confirmations already agreed elsewhere", "Bad news, complaints and sensitive feedback"],
                ["Team updates during a live event", "Messages to people who have not agreed to be contacted on their phone"],
              ],
            },
            {
              type: "text",
              md: `### Good practice for business messaging

- **Write complete messages.** One clear message is better than six fragments: "Hi Pravesh, can you confirm the AV crew arrives at 06:30 tomorrow at the Umhlanga venue, loading bay B? Thanks" beats "Hi", "Quick q", "Tomorrow", "What time?".
- **Move agreements to email.** If a price, date or scope change is agreed on WhatsApp, confirm it by email: "As agreed on WhatsApp just now, we'll add 20 delegates at R1 400 each, R28 000 in total."
- **Be careful with voice notes.** They are convenient for the sender but harder for the reader: they cannot be skimmed or searched and are awkward to play in a meeting. Use them sparingly, and never for anything that needs a record.
- **Think about groups.** Create groups with a clear purpose, add only people who need to be there, and remove people when the project ends. Remember that group members can see each other's phone numbers, which are personal information.
- **Emojis and tone.** A thumbs-up can be a perfectly good acknowledgement within a team. With clients and senior people, match their style, and avoid emojis in anything serious.
- **Marketing messages are different.** Sending promotional messages to people who have not agreed to receive them is direct marketing, and POPIA generally requires consent (or an existing customer relationship) and an opt-out. See Marketing on a Small Budget and Legal Essentials for Owners.`,
            },
            {
              type: "text",
              md: `### Boundaries

Messaging apps make it easy for work to follow you everywhere. For owners in particular, the client who messages at 21:30 on a Sunday can quietly take over your evenings, and staff learn from your example whether replying at midnight is expected.

Practical boundaries that many businesses use:

- **Set expectations up front.** Tell clients when you respond to messages: "We reply to WhatsApp messages between 08:00 and 17:00 on weekdays. For emergencies on an event day, call the on-site number."
- **Use a business number or business account** where possible, separate from your personal one, with an automatic away message outside working hours.
- **Do not reward out-of-hours messages with instant replies** unless it is genuinely urgent. Reply in working hours, politely.
- **As a manager, do not message staff after hours** unless it is an emergency. If you draft messages late, schedule them or send them in the morning.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Ayesha resets expectations",
              md: `Ayesha noticed she was answering client messages until 22:00 most nights. She added a line to every new client welcome email: *"Our office hours are 08:00 to 17:00, Monday to Friday. We reply to emails and WhatsApp messages in that time. On your event days, your account manager will be available on their cell from setup to close."* She also set up an away message on Coastline's business WhatsApp number. Clients adjusted within a few weeks, and none complained.`,
            },
            {
              type: "scenario",
              title: "The Sunday night message",
              situation: `At 21:15 on a Sunday, Thandeka sends Sipho a WhatsApp: "Hi Sipho, sorry for the late msg. Can we add 5 more delegates for the April event? Let me know." The event is three weeks away.`,
              question: "What is the best response?",
              options: [
                {
                  text: "Reply immediately with \"Sure, no problem!\" so she knows Coastline is responsive.",
                  quality: "poor",
                  feedback:
                    "It commits Coastline to a change with a cost (5 x R1 400 = R7 000) without confirming the price or venue capacity, on a channel that leaves a weak record. It also teaches the client that Sunday-night replies are normal.",
                },
                {
                  text: "On Monday morning, reply on WhatsApp that he is checking with the venue, then send an email confirming the extra cost (R7 000) and asking her to approve it.",
                  quality: "best",
                  feedback:
                    "Three weeks out, this is not urgent. Replying in working hours sets a sensible boundary, and moving the commercial detail to email creates a clear record of the cost and approval.",
                },
                {
                  text: "Ignore it and wait for her to email.",
                  quality: "poor",
                  feedback:
                    "Ignoring a client's message is discourteous. A Monday-morning reply respects the boundary without leaving her wondering.",
                },
                {
                  text: "Reply on Sunday night but ask her not to message after hours again.",
                  quality: "ok",
                  feedback:
                    "Being clear about hours is fair, but replying on Sunday night to say so is contradictory, and it may come across as a rebuke. It is better to set expectations in the welcome email and simply reply in working hours.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Use messaging apps for quick coordination; use email for agreements, prices, approvals and anything you will need to find later.",
                "Write complete messages, use voice notes sparingly and confirm anything agreed on WhatsApp by email.",
                "Group members see each other's numbers; set groups up with a purpose and the right members.",
                "Set clear response hours, use a separate business number where possible and model healthy boundaries for your team.",
              ],
            },
          ],
        },
        {
          id: "m5-proofreading-ai",
          title: "Proofreading and using AI writing tools responsibly",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `A single error can undo a well-written email: the wrong client name, a missing zero in a price, "R12 000" where you meant "R120 000", or an attachment that is not attached. Proofreading is the final step, and for important messages it deserves a few deliberate minutes.`,
            },
            {
              type: "framework",
              title: "A two-minute proofreading routine for important emails",
              steps: [
                { name: "Check the people", description: "Is it going to the right people in To, Cc and Bcc? Is every name spelled correctly, with the right title?" },
                { name: "Check the numbers", description: "Read every amount, date, time and reference number against the source. Does the arithmetic add up? Is the day of the week right for the date?" },
                { name: "Check the ask", description: "Is the bottom line and the ask in the first few lines? Is the deadline clear?" },
                { name: "Check the tone", description: "Read it as the recipient would, ideally aloud. Would you be comfortable if it were forwarded to their manager?" },
                { name: "Check attachments and links", description: "Is the attachment there, is it the right version, and does the link work?" },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Protect yourself from sending too soon",
              md: `For difficult or high-stakes emails, write the message with the To field empty and fill it in only when the message is ready. Many email programs also let you delay sending by a few seconds, or schedule messages, which gives you a chance to catch a mistake.`,
            },
            {
              type: "text",
              md: `### Using AI writing tools responsibly

AI writing assistants can be genuinely useful: they can tidy grammar, suggest a clearer structure, shorten a long draft, or help you find a more diplomatic way to say something difficult. They are especially helpful when writing in a second language. They also bring risks you need to manage.

- **You remain responsible for every word you send.** AI tools can invent facts, misread your intent or produce a confident tone that does not sound like you. Read every word before you send it.
- **Protect confidential information.** Do not paste client data, personal information, prices, contracts or internal matters into an AI tool unless your organisation has approved it for that purpose and you understand how the information will be used and stored. Check your organisation's policy first.
- **Check numbers and names yourself.** AI tools can change figures, dates or names when rewriting. Compare the final version against your original.
- **Keep your voice.** Heavily AI-written messages often sound generic and over-polished, which can feel impersonal to people who know you. Use the tool to improve your draft, not to replace your judgement.
- **Be open where it matters.** For important documents, follow your organisation's rules about disclosing AI assistance.`,
            },
            {
              type: "table",
              caption: "Before and after: a draft improved with care",
              headers: ["Original draft", "After an AI suggestion, checked and edited by the writer"],
              rows: [
                [
                  "hi thandeka the venue says the hall thing is fixed now so we can use main hall on day 2 after all, also we need the final dietary list still and the invoice for extra people is attached its R28 000",
                  "Hi Thandeka. Good news: the venue has finished the repairs, so we're back in the main hall on day 2. **Two things:** (1) Could you send the final dietary list by Wednesday? (2) The invoice for the 20 additional delegates (R28 000) is attached. Thanks, Sipho",
                ],
              ],
            },
            {
              type: "text",
              md: `In the example above, Sipho asked an AI assistant to tidy the draft. Its first suggestion opened with "I trust this message finds you well" and changed "R28 000" to "R2 800". Sipho removed the stiff opening, corrected the amount and added the deadline himself. The tool helped, but his checking made the email right.`,
            },
            {
              type: "scenario",
              title: "The tempting shortcut",
              situation: `Ayesha needs to send a detailed proposal to a new corporate client. She is tempted to paste the client's confidential briefing document, including staff names and budget figures, into a free online AI tool and ask it to write the proposal.`,
              question: "What is the most responsible approach?",
              options: [
                {
                  text: "Paste the whole briefing in; it is the quickest way to get a good proposal.",
                  quality: "poor",
                  feedback:
                    "This could expose the client's confidential and personal information to a service whose data handling she does not control, which may breach her confidentiality obligations and privacy law. A leak would damage the relationship badly.",
                },
                {
                  text: "Write the proposal herself without any help at all.",
                  quality: "ok",
                  feedback:
                    "This is safe, but it gives up a useful tool unnecessarily. AI can help with structure and wording if confidential details are left out or an approved tool is used.",
                },
                {
                  text: "Use the AI tool for structure and wording with the confidential details removed (or use a tool her business has approved for such data), then add the specifics and check every fact herself.",
                  quality: "best",
                  feedback:
                    "This gets the benefit of the tool while protecting the client's information, and keeps Ayesha responsible for accuracy and tone. It is the balanced, professional approach.",
                },
              ],
            },
            {
              type: "reflection",
              key: "bwe-writing-habits",
              prompt: "Which one habit from this course will make the biggest difference to your writing? How will you remind yourself to use it for the next two weeks?",
            },
            {
              type: "takeaways",
              items: [
                "Proofread important emails for people, numbers, the ask, tone and attachments.",
                "Leave the To field empty on high-stakes emails until the message is ready.",
                "AI writing tools can help, but you are responsible for every word; check facts, numbers and names yourself.",
                "Never paste confidential or personal information into an AI tool unless it is approved for that use.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m5-q1",
          prompt: "You are emailing an event reminder to 80 clients from different companies. What is the best practice?",
          options: [
            "Put the addresses in Bcc (or use a mailing tool) to protect their personal information",
            "Put all 80 addresses in To",
            "Put all 80 addresses in Cc",
            "Send it from your personal email account",
          ],
          correctIndex: 0,
          explanation: "Email addresses are personal information under POPIA. Bcc or a proper mailing tool keeps them private and prevents reply-all storms.",
        },
        {
          id: "m5-q2",
          prompt: "A supplier agrees on WhatsApp to reduce a quote from R40 000 to R36 000. What should you do?",
          options: [
            "Nothing more; the WhatsApp message is enough",
            "Send a voice note confirming it",
            "Confirm the agreed price and scope by email so there is a clear record",
            "Screenshot the chat and post it in a group",
          ],
          correctIndex: 2,
          explanation: "Agreements about price and scope belong in email or a document, where they can be found and referred to later. WhatsApp is fine for the conversation, not the record.",
        },
        {
          id: "m5-q3",
          prompt: "An AI tool rewrites your email to a client. What is the most important thing to check before sending?",
          options: [
            "That it uses longer words than your original",
            "That it includes an emoji",
            "That it is longer than the original",
            "That the facts, numbers and names are correct and the tone sounds like you",
          ],
          correctIndex: 3,
          explanation: "AI tools can change figures or names and produce a generic tone. You remain responsible for every word, so check accuracy and voice.",
        },
        {
          id: "m5-q4",
          prompt: "A client regularly messages you after 21:00 about non-urgent matters. What is the most sustainable approach?",
          options: [
            "Always reply immediately to show commitment",
            "Set clear response hours (for example in a welcome email or away message) and reply in working hours",
            "Block the client's number",
            "Reply late at night asking them to stop",
          ],
          correctIndex: 1,
          explanation: "Clear, communicated hours and consistent working-hours replies set a boundary without damaging the relationship. Instant late replies teach the client to keep messaging late.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fa-q1",
        prompt: "Your manager needs to approve a R60 000 software purchase by Friday. Which opening is best?",
        options: [
          "\"I've been researching software options for a few weeks and wanted to share my findings.\"",
          "\"Hope you had a good weekend! Quick one about software.\"",
          "\"I need your approval by Friday for R60 000 to buy the booking system. I recommend we go ahead; details below.\"",
          "\"Please see the attached spreadsheet.\"",
        ],
        correctIndex: 2,
        explanation: "It states the decision, amount, deadline and recommendation upfront, so the manager knows exactly why they are reading.",
      },
      {
        id: "fa-q2",
        prompt: "Which subject line best supports a reader who will search for this email in two months?",
        options: [
          "\"Invoice INV-0517, Harbour Foods catering, R18 400, due 30 June\"",
          "\"Invoice\"",
          "\"As discussed\"",
          "\"Hi!\"",
        ],
        correctIndex: 0,
        explanation: "Specific subject lines with names, reference numbers, amounts and dates are easy to find later and tell the reader what the email is before opening it.",
      },
      {
        id: "fa-q3",
        prompt: "A colleague writes in English as a second language and asks how to make their emails sound more professional. What is the best advice from this course?",
        options: [
          "Use longer, more formal words to sound more educated",
          "Use short sentences and plain words, put the ask first, and read important emails aloud before sending",
          "Avoid writing; always phone instead",
          "Copy phrases like \"kindly be advised\" from older emails",
        ],
        correctIndex: 1,
        explanation: "Plain English, short sentences and a clear ask are what busy readers value most. Stiff formal phrases make writing harder to read, not more professional.",
      },
      {
        id: "fa-q4",
        prompt: "A client asks for a free extra service that would cost your business R12 000. You cannot absorb it. Which reply is best?",
        options: [
          "\"We'll see what we can do.\"",
          "Several paragraphs on your costs before mentioning that it may be difficult",
          "\"No.\"",
          "\"Thanks for asking. Unfortunately we can't include it at no charge, as it would cost about R12 000. We could offer a smaller version at no cost, or the full service at cost. Which would you prefer?\"",
        ],
        correctIndex: 3,
        explanation: "It acknowledges, says no clearly and early, gives one reason and offers alternatives, keeping the relationship warm.",
      },
      {
        id: "fa-q5",
        prompt: "In a weekly update to a client, which status line is most useful?",
        options: [
          "\"Lots happening this week!\"",
          "\"At risk: the printer has slipped by three days; we have a backup printer lined up and will confirm by Tuesday.\"",
          "\"Please see below for everything we did.\"",
          "\"No problems at all\" (even though there is one)",
        ],
        correctIndex: 1,
        explanation: "An honest status, the specific risk, the plan and the next update let the client understand the position in seconds and trust what you tell them.",
      },
      {
        id: "fa-q6",
        prompt: "An invoice for R75 000 is 21 days overdue. Your two earlier reminders got no reply. What is the best next step?",
        options: [
          "Send an angry email in capitals",
          "Stop chasing to avoid upsetting the client",
          "Phone your contact and the client's accounts payable team, then email confirming what was agreed, with the invoice number, amount and a copy attached",
          "Post about the late payer on social media",
        ],
        correctIndex: 2,
        explanation: "Escalate clarity, not emotion: change channel, widen the circle to accounts payable, and confirm in writing. Many late payments have administrative causes that a call can uncover.",
      },
      {
        id: "fa-q7",
        prompt: "Which is the best written apology for a delivery that arrived a day late and delayed a client's launch?",
        options: [
          "\"I'm sorry your stock arrived a day late and held up your launch. That was our error, and we've added a delivery check the day before every dispatch so it doesn't happen again.\"",
          "\"We apologise for any inconvenience.\"",
          "\"Sorry, but the roads were bad.\"",
          "\"Sorry if you felt the delivery was late.\"",
        ],
        correctIndex: 0,
        explanation: "It is specific about the problem and its impact, takes ownership with no \"but\" or \"if\", and states a concrete change.",
      },
      {
        id: "fa-q8",
        prompt: "Your email is going to a client, and your manager wants to stay informed but will not act. Where should the manager go?",
        options: [
          "To, alongside the client",
          "Bcc, so the client does not know",
          "Nowhere; forward it later",
          "Cc",
        ],
        correctIndex: 3,
        explanation: "Cc is for people who need to know but not act. Secretly bcc'ing a manager on client correspondence risks embarrassment if they reply-all.",
      },
      {
        id: "fa-q9",
        prompt: "The same news (a meeting room has changed) must go to a client, a colleague who manages signage, and the company owner. Which approach is best?",
        options: [
          "One long email to all three with every detail",
          "A WhatsApp voice note to all three",
          "Tell only the colleague",
          "Three short messages: reassurance for the client, specific actions for the colleague, a two-line FYI for the owner",
        ],
        correctIndex: 3,
        explanation: "Different readers care about different things. Tailoring a short message to each gives every reader what they need and nothing they do not.",
      },
      {
        id: "fa-q10",
        prompt: "A supplier sends you a voice note agreeing to change a delivery date and price. What should you do?",
        options: [
          "Reply with a thumbs-up emoji",
          "Confirm the new date and price by email so there is a written record",
          "Forward the voice note to your accountant",
          "Nothing; voice notes are binding",
        ],
        correctIndex: 1,
        explanation: "Commercial changes belong in a written record. Voice notes cannot be skimmed, searched or easily referred to if there is a dispute.",
      },
      {
        id: "fa-q11",
        prompt: "You want to use an AI tool to improve a proposal that includes a client's confidential pricing and staff names. What is the responsible approach?",
        options: [
          "Remove the confidential details (or use a tool your organisation has approved for such data), then check every fact and number in the result yourself",
          "Paste everything in; AI tools never store data",
          "Let the AI send the proposal directly",
          "Ask the AI to add more impressive numbers",
        ],
        correctIndex: 0,
        explanation: "Protect confidential and personal information, and stay responsible for accuracy. AI can help with wording and structure, not judgement or facts.",
      },
      {
        id: "fa-q12",
        prompt: "An email thread about an event layout has reached 15 replies without a decision, and the deadline is tomorrow. What should you do?",
        options: [
          "Reply-all again with another suggestion",
          "Wait for someone else to decide",
          "Call the decision-maker, agree the layout, then send one fresh email with a clear subject line confirming the final version",
          "Mute the thread",
        ],
        correctIndex: 2,
        explanation: "When a thread stops producing decisions, change channel to decide, then create a single clear written record that everyone can find.",
      },
    ],
  },
};

export default course;
