import type { CourseContent } from "../schema";

const course: CourseContent = {
  slug: "decisions-with-incomplete-data",
  description: `The decisions that matter most at work rarely come with complete information. Should we launch before the market research is finished? Bid for the tender, or partner with a rival? Hire now on a forecast, or wait for the contract to be signed? Waiting for certainty is itself a decision, and usually an expensive one. The people who rise in organisations are not those who are always right; they are those who make **sound decisions under uncertainty, consistently, and can explain why**.

This advanced course gives you the tools experienced decision-makers use. You will learn to separate decision quality from outcome luck, match your speed to how reversible a decision is, and frame choices so that you aren't trapped in a false "yes or no". You'll work with expected value and decision trees, use base rates and update your beliefs when new evidence arrives, and calculate when more information is worth paying for. Then you'll learn to guard against the biases that distort judgement, run pre-mortems, make better decisions as a group, and manage risk through staged commitments, options and clear triggers.

Every concept is grounded in worked numerical examples in rand and in realistic business dilemmas, from engineering tenders and product launches to credit decisions and warehouse expansions. You will finish with a practical decision toolkit you can use the next time the data runs out before the deadline does.`,
  outcomes: [
    "Distinguish decision quality from outcome quality and evaluate past decisions fairly",
    "Match decision speed and rigour to how reversible and consequential a decision is",
    "Build simple decision trees and use expected value to compare uncertain options",
    "Use base rates and update probability estimates logically when new evidence arrives",
    "Calculate whether additional information or research is worth its cost",
    "Apply pre-mortems and structured group techniques to counter common judgement biases",
    "Manage risk using likelihood-impact assessment, staged commitments and clear decision triggers",
  ],
  audience: [
    "Experienced managers and senior specialists who make consequential decisions with imperfect data",
    "Leaders responsible for investments, launches, tenders, hiring plans or risk decisions",
    "Analysts and advisers who want to frame recommendations in terms of probability and risk",
    "Graduates of foundation courses in business acumen who want a rigorous next step",
  ],
  modules: [
    {
      id: "deciding-when-you-cant-know",
      title: "Deciding When You Can't Know",
      summary: "The foundations of good decisions under uncertainty: separating skill from luck, matching speed to reversibility, and framing the decision correctly before you analyse it.",
      lessons: [
        {
          id: "decisions-versus-outcomes",
          title: "Good decisions, bad outcomes",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Imagine two managers. One launches a product after careful research, sound analysis and sensible risk controls, and it fails because a competitor unexpectedly halves its price. The other launches on a hunch, without testing, and it succeeds because the market happened to move in their favour.

Most organisations reward the second manager and blame the first. That is a mistake with long-term consequences. In an uncertain world, **a good decision can lead to a bad outcome, and a bad decision can lead to a good one.** Judging decisions purely by results, a habit sometimes called "resulting", teaches people to take lucky gambles and to avoid well-judged risks.`,
            },
            {
              type: "table",
              caption: "Decision quality and outcome are different things",
              headers: ["", "Good outcome", "Bad outcome"],
              rows: [
                ["Good decision process", "Deserved success", "Bad luck: learn, but don't punish the process"],
                ["Poor decision process", "Dumb luck: dangerous if rewarded", "Deserved failure: fix the process"],
              ],
            },
            {
              type: "text",
              md: `### What makes a decision good?

Because you can't control outcomes, judge a decision by what was in the decision-maker's control at the time:

- **Was the problem framed correctly?** The right question, with real alternatives.
- **Was the information proportionate?** Enough to decide well, without waiting past the point where delay costs more than it saves.
- **Were the probabilities and consequences thought through?** Including the downside.
- **Were biases checked?** Did anyone challenge the favoured option?
- **Was the risk managed?** Could the decision be staged, hedged or reversed?

### Three kinds of unknown

It also helps to name the kind of uncertainty you face. **Risk** is when you can reasonably estimate the probabilities, such as default rates on a large loan book. **Uncertainty** is when you can name the possible outcomes but can only roughly estimate their likelihood, as with a new product launch. **Ambiguity** is when you're not even sure what the possible outcomes are, as with a new technology reshaping your industry. The further along that spectrum you are, the more you should value flexibility over precision.`,
            },
            {
              type: "callout",
              variant: "insight",
              title: "Ask \"what did we know then?\"",
              md: "When reviewing a decision, reconstruct what was known at the time it was made. Hindsight makes outcomes feel inevitable (\"we should have seen that coming\"). If the information wasn't reasonably available, the outcome is a lesson about the world, not a verdict on the decision-maker.",
            },
            {
              type: "scenario",
              title: "The failed launch review",
              situation: `You're the general manager of **Protea Home Care**, a maker of household cleaning products. Eighteen months ago, your brand manager, Naledi, recommended launching a premium eco-friendly range. Her case included consumer research in three cities, a successful two-month pilot in 12 stores, and a plan to stop the range if sales fell below 60% of target after six months.

The range was launched nationally. Four months later, a large competitor released a similar range at 30% lower prices. Sales fell to 45% of target, and Naledi triggered the stop plan. Total loss: **R3.8 million**. The executive committee wants to know "who is accountable".`,
              question: "How do you present this to the committee?",
              options: [
                {
                  text: "Accept that Naledi's recommendation lost R3.8 million and recommend she no longer leads major launches.",
                  quality: "poor",
                  feedback: "This is resulting: judging the decision only by its outcome. Naledi's process was strong: research, a pilot, and a pre-agreed stop rule that she followed, which capped the loss. Punishing her teaches every manager to avoid well-managed risks and to hide stop triggers. The organisation would lose far more than R3.8 million in future caution.",
                },
                {
                  text: "Argue that the loss was entirely due to bad luck and that no lessons need to be learned.",
                  quality: "ok",
                  feedback: "Defending a good process is right, but \"no lessons\" is too strong. Good reviews still ask what could have been better. Was competitor response considered? Could the national roll-out have been phased? A strong process can be improved without blaming the person.",
                },
                {
                  text: "Separate the decision from the outcome: show what was known at the time, highlight that the stop rule limited the loss, and identify one or two improvements (for example, explicitly modelling a competitor price response and phasing the roll-out by region).",
                  quality: "best",
                  feedback: "This is how mature organisations review decisions. You defend a sound process, credit the discipline of the stop rule, and still extract useful lessons. It encourages good risk-taking while improving the next decision. The committee gets accountability for the process, which is what people can actually control.",
                },
                {
                  text: "Point out that the competitor's move couldn't have been predicted, so nobody is accountable.",
                  quality: "poor",
                  feedback: "Competitor responses to a successful pilot are in fact quite predictable in general, even if their timing and price aren't. Declaring that nobody is accountable avoids the real question: was the process sound, and how can it improve? Accountability for process is not blame.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Good decisions can have bad outcomes, and bad decisions can have good ones.",
                "Judge decisions on the process and the information available at the time, not on results alone.",
                "Distinguish risk, uncertainty and ambiguity; the less you can estimate, the more flexibility matters.",
                "Reward well-managed risk-taking, including disciplined stop rules, or people will stop taking good risks.",
              ],
            },
          ],
        },
        {
          id: "one-way-and-two-way-doors",
          title: "Reversible and irreversible decisions",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Not all decisions deserve the same amount of analysis. A useful distinction separates **two-way doors** (decisions you can easily reverse if they turn out wrong) from **one-way doors** (decisions that are costly or impossible to undo).

The mistake organisations make is treating every decision as a one-way door: committees, sign-offs and requests for more data, even for choices that could be tested and reversed in a week. Meanwhile, genuinely irreversible decisions sometimes get rushed because the process is the same for everything.`,
            },
            {
              type: "table",
              caption: "Matching rigour to reversibility",
              headers: ["", "Two-way door", "One-way door"],
              rows: [
                ["Examples", "Changing a price on one product line; trialling a new shift pattern; testing an ad campaign", "Signing a 10-year lease; acquiring a company; closing a factory; a major restructuring"],
                ["Cost of being wrong", "Low; reverse and learn", "High; can't easily undo"],
                ["Right speed", "Fast; decide with partial information", "Deliberate; invest in analysis and challenge"],
                ["Who decides", "Push down to the people closest to it", "Senior, with structured input"],
                ["Main risk", "Slowness and missed learning", "Hasty commitment"],
              ],
            },
            {
              type: "text",
              md: `### How much information is enough?

For two-way doors, waiting for near-certainty is usually a mistake, because the cost of delay outweighs the cost of an occasional wrong call you can fix. A common rule of thumb among experienced leaders is to decide when you have **roughly 70% of the information you wish you had**. Waiting for 90% often means you've waited too long.

For one-way doors, it's worth gathering more, but even then, the question is not "Do we have all the information?" but "**Would the information we're waiting for actually change the decision?**" If not, waiting only adds cost.

### Turning one-way doors into two-way doors

Often the smartest move is to redesign a decision so that it becomes more reversible:

- **Pilot before rolling out.** Test in one region first.
- **Lease before buying**, or negotiate a break clause.
- **Hire on contract** before committing to permanent roles.
- **Build in stages**, committing to the next stage only when the previous one proves itself.

Reversibility usually costs something (a higher lease rate, a slower roll-out), but it buys you the right to change your mind.`,
            },
            {
              type: "scenario",
              title: "The distribution centre decision",
              situation: `You're COO of **Ubuhle Retail**, a fashion retailer with 60 stores. Online sales have grown 40% a year for three years. The team proposes signing a **10-year lease** on a 15 000 m² distribution centre for online orders, at R1.1 million a month. Your current space will run out in about 12 months.

The landlord also offers a 5-year lease with an option to renew, at 12% higher rent, and a smaller 9 000 m² unit nearby on a 3-year lease.`,
              question: "How should you approach the decision?",
              options: [
                {
                  text: "Sign the 10-year lease now to lock in the lower rent. Growth has been consistent for three years.",
                  quality: "poor",
                  feedback: "This is a one-way door being treated casually. Three years of 40% growth is not a reliable forecast for ten. Growth rates in online retail often slow, and a 10-year commitment of about R132 million is very hard to reverse. Lower rent is not worth much if half the space sits empty in year five.",
                },
                {
                  text: "Wait for another year of sales data before deciding.",
                  quality: "poor",
                  feedback: "Waiting is a decision too. With space running out in 12 months and lead times for fitting out a distribution centre, waiting a year risks being unable to fulfil orders. More data would help, but delay has a real cost here.",
                },
                {
                  text: "Compare the options as a reversibility trade-off: the 5-year lease with renewal costs about 12% more but halves the commitment, and the smaller unit could be a stepping stone. Model each against slower and faster growth scenarios before choosing.",
                  quality: "best",
                  feedback: "This treats the decision as the one-way door it is and looks for ways to make it more reversible. Paying a premium for flexibility is often worthwhile when the forecast is uncertain. Testing each option against several growth scenarios shows which choice holds up best, not just which is cheapest if the base case comes true.",
                },
                {
                  text: "Ask the e-commerce team for a more detailed 10-year forecast to justify the decision.",
                  quality: "ok",
                  feedback: "Better forecasting helps, but a more detailed 10-year forecast is not much more reliable than a simple one; the uncertainty is real, not a lack of effort. Rather than seeking false precision, focus on choosing an option that performs reasonably across a range of futures.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Two-way doors can be reversed cheaply: decide fast and learn. One-way doors deserve deliberate analysis.",
                "Decide with roughly 70% of the information you'd like for reversible decisions; waiting for certainty is costly.",
                "Ask whether the information you are waiting for would actually change the decision.",
                "Redesign one-way doors into two-way doors through pilots, leases, break clauses and staging.",
              ],
            },
          ],
        },
        {
          id: "framing-the-decision",
          title: "Framing the decision before you analyse it",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Many poor decisions are made with excellent analysis of the wrong question. Before you calculate anything, make sure you're deciding the right thing.

The most common framing trap is the **"whether or not" decision**: "Should we open the new branch or not?" Framed this way, there are only two options, and one of them is usually doing nothing. Research on organisational decisions has repeatedly found that those framed as a single yes/no choice fail more often than those where several alternatives were considered.`,
            },
            {
              type: "framework",
              title: "Framing a decision well",
              intro: "Spend fifteen minutes on these five steps before any analysis.",
              steps: [
                { name: "State the real objective", description: "Not \"open a branch\" but \"grow revenue in the eastern suburbs by R8 million within two years\". The objective opens up options; the proposal narrows them." },
                { name: "Generate at least three real options", description: "Ask: what else could achieve the objective? What would we do if the favoured option were impossible? Could we do two options at once on a smaller scale?" },
                { name: "Agree the criteria", description: "Decide upfront how you'll judge the options: profit, risk, speed, strategic fit, reversibility. Weight them if needed." },
                { name: "Identify the key uncertainties", description: "Which unknowns would most change the answer? Those are what your analysis should focus on." },
                { name: "Ask what would change your mind", description: "Write down what evidence would make you choose differently. It protects against looking only for evidence that supports a favourite." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "Widening the frame",
              md: `**Original frame:** "Should Ridgeview Dental open a fourth practice in Pretoria East for R4.5 million?"

**Reframed objective:** "Serve the growing patient demand from Pretoria East, worth an estimated R6 million a year."

**Options that emerge:**
1. Open a full new practice (R4.5 million, 12 months).
2. Extend hours at the nearest existing practice and add two chairs (R900 000, 3 months).
3. Open a two-chair satellite practice in a medical centre (R1.6 million, 5 months), with the option to expand.
4. Partner with an existing practice in the area that is looking for a buyer.

Option 3 might capture most of the demand with a third of the capital and a fraction of the risk, and it keeps the door open to a full practice later.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Beware the decision that's already been made",
              md: "Sometimes a \"decision\" arrives with the answer already chosen, and the analysis is expected to justify it. If you're asked to analyse a single option, it's worth asking politely: \"What alternatives were considered?\" Even one well-developed alternative improves the quality of the final choice.",
            },
            {
              type: "reflection",
              key: "incomplete-framing",
              prompt: "Think of a decision your team faces now. Write it as a \"whether or not\" question, then rewrite the objective behind it and list two alternatives that weren't originally on the table.",
            },
            {
              type: "takeaways",
              items: [
                "Frame before you analyse; excellent analysis of the wrong question is worthless.",
                "Avoid \"whether or not\" framing; state the objective and generate at least three real options.",
                "Agree criteria and identify key uncertainties before evaluating options.",
                "Write down what would change your mind, to guard against seeing only supportive evidence.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m1q1",
          prompt: "A sales director approved a large discount for a client after checking the client's payment history, profitability and competitive offers. Six months later, the client went into business rescue. How should this decision be judged?",
          options: [
            "As a bad decision, because the company lost money",
            "As a good decision, because the outcome was outside the director's control",
            "It can't be judged without knowing the final loss",
            "On the quality of the process given what was knowable at the time, and whether any warning signs were reasonably available and missed",
          ],
          correctIndex: 3,
          explanation: "Decisions should be judged on process and the information available at the time. A bad outcome doesn't prove a bad decision, but nor does it prove a good one. The fair question is whether available warning signs were checked.",
        },
        {
          id: "m1q2",
          prompt: "Which of these is the clearest example of a two-way door decision?",
          options: [
            "Acquiring a competitor",
            "Trialling a new delivery-time promise in one region for six weeks",
            "Signing a seven-year outsourcing contract",
            "Closing a manufacturing plant",
          ],
          correctIndex: 1,
          explanation: "A time-limited regional trial can be reversed cheaply and generates learning. The others involve large commitments that are costly or impossible to undo, so they deserve more deliberate analysis.",
        },
        {
          id: "m1q3",
          prompt: "A team is debating \"Should we replace our CRM system or not?\" What is the best first step to improve the decision?",
          options: [
            "Restate the objective (for example, reduce lead-response time and improve conversion) and generate several options, such as configuration changes, an add-on tool or replacement",
            "Get three quotes from CRM vendors",
            "Survey staff on whether they like the current system",
            "Calculate the cost of the current system",
          ],
          correctIndex: 0,
          explanation: "A \"whether or not\" frame limits you to two options. Clarifying the objective opens up alternatives that might achieve the goal more cheaply or quickly. Quotes and surveys come later, once the frame is right.",
        },
        {
          id: "m1q4",
          prompt: "You are deciding whether to expand a call centre. You're waiting for a market report due in eight weeks, but your analysis shows you would expand under every plausible finding in the report. What should you do?",
          options: [
            "Wait for the report, because more information is always better",
            "Commission a second report to confirm the first",
            "Decide now, because the information you are waiting for would not change the decision, and delay has a cost",
            "Expand by half as much as planned until the report arrives",
          ],
          correctIndex: 2,
          explanation: "Information is only valuable if it could change your decision. If every plausible result leads to the same choice, waiting adds delay without improving the decision.",
        },
      ],
    },
    {
      id: "thinking-in-probabilities",
      title: "Thinking in Probabilities",
      summary: "The quantitative core of the course: expected value and decision trees, base rates and updating beliefs with evidence, and calculating whether more information is worth paying for.",
      lessons: [
        {
          id: "expected-value-and-decision-trees",
          title: "Expected value and decision trees",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `When outcomes are uncertain, you can't compare options by their best case or their most likely case alone. **Expected value (EV)** weighs every possible outcome by its probability:

> EV = Σ (probability of each outcome × value of that outcome)

EV is the average result you'd get if you could make the same decision many times. You only make most business decisions once, but organisations make many similar decisions, so a habit of choosing higher-EV options pays off across the portfolio.

A **decision tree** lays out choices and uncertain events in sequence, so that you can calculate EV for multi-step decisions.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Umoya Engineering and the municipal tender",
              md: `Umoya Engineering, a mid-sized civil engineering firm in the Eastern Cape, is considering a municipal water-infrastructure tender.

**Option A: bid alone.** Preparing the bid costs **R300 000**. Umoya estimates a **25%** chance of winning. If it wins, there's a **70%** chance of finishing on budget for a profit of **R2.4 million**, and a **30%** chance of cost overruns leading to a **R600 000 loss**.

**Option B: bid in a joint venture** with a larger firm. Bid costs are shared (**R150 000** each). The JV's stronger credentials raise the win chance to **40%**, but profit and losses are split 50:50.

**Option C: don't bid.** EV = R0.`,
            },
            {
              type: "table",
              caption: "Working back through the tree",
              headers: ["Step", "Bid alone", "Joint venture"],
              rows: [
                ["Value if won: on budget", "R2.4m × 70% = R1.68m", "R1.2m × 70% = R0.84m"],
                ["Value if won: overrun", "−R0.6m × 30% = −R0.18m", "−R0.3m × 30% = −R0.09m"],
                ["EV if won", "R1.50m", "R0.75m"],
                ["× probability of winning", "R1.50m × 25% = R375 000", "R0.75m × 40% = R300 000"],
                ["Less bid cost", "−R300 000", "−R150 000"],
                ["Expected value of the option", "+R75 000", "+R150 000"],
              ],
            },
            {
              type: "text",
              md: `Bidding alone has the bigger prize but the joint venture has **double the expected value**, because the bid cost is halved and the win probability rises. It also halves the worst-case loss on the project. Bidding alone loses the R300 000 bid cost 75% of the time.

### Beyond the average

EV is the starting point, not the final answer. Three adjustments matter:

- **Can you survive the downside?** If an overrun loss of R600 000 would threaten Umoya's survival, reducing that risk is worth giving up some EV.
- **How reliable are the probabilities?** Run the tree with a range. If the JV wins under all reasonable estimates, the decision is robust.
- **What isn't in the tree?** Strategic value, such as building credentials for future solo bids, may be worth adding explicitly.`,
            },
            {
              type: "framework",
              title: "Building a useful decision tree",
              steps: [
                { name: "Start with the decision", description: "List the options at the root, including doing nothing." },
                { name: "Add the key uncertainties in order", description: "For each option, what uncertain events follow? Keep to the two or three that matter most." },
                { name: "Estimate probabilities and payoffs", description: "Use data and base rates where possible; make judgements explicit where not. Probabilities at each branch must add up to 100%." },
                { name: "Roll back from right to left", description: "Calculate EV at each chance point, then compare options at the decision point." },
                { name: "Test sensitivity", description: "Change the most uncertain probability. At what value does the preferred option change? That break-even probability is often the most useful number in the analysis." },
              ],
            },
            {
              type: "callout",
              variant: "tip",
              title: "Find the break-even probability",
              md: "For Umoya bidding alone, EV = (win probability × R1.5m) − R300 000. EV is zero when the win probability is 20%. So the real question for the team is simple: do we believe our chance of winning alone is comfortably above 20%? That is a far easier discussion than debating the whole tree.",
            },
            {
              type: "takeaways",
              items: [
                "Expected value weighs every outcome by its probability; it's the long-run average of a decision.",
                "Decision trees lay out choices and uncertainties in sequence; roll back from right to left.",
                "Check survivability of the downside, the reliability of probabilities, and what's missing from the tree.",
                "The break-even probability often turns a complex debate into a single, answerable question.",
              ],
            },
          ],
        },
        {
          id: "base-rates-and-updating",
          title: "Base rates and updating your beliefs",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `Where do the probabilities in a decision tree come from? Too often, from gut feel shaped by how compelling the particular case seems. Two habits produce far better estimates.

### 1. Start with the base rate (the outside view)

The **base rate** is how often something happens in a reference group of similar situations. Before judging your specific case (the inside view), ask: *in cases like this, what usually happens?*

- What share of our new product launches hit their year-one target? (Perhaps 30%.)
- How often do IT projects of this size finish on time? (Often well under half.)
- How many acquisitions in our industry deliver the promised synergies?

Then adjust from the base rate for the specific features of your case, but cautiously. People routinely believe their project is the exception; most are not.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "The planning fallacy in action",
              md: "A project team estimates that an ERP upgrade will take 9 months. The team's past three similar projects took 13, 16 and 14 months. The base rate suggests about 14 months. Unless the team can point to specific, concrete reasons why this project differs (not just \"we've learned our lesson\"), the planning assumption should move much closer to 14 months.",
            },
            {
              type: "text",
              md: `### 2. Update with evidence, in proportion

When new evidence arrives, such as a test result, a pilot or an expert opinion, you should update your estimate. But by how much? The trap is overreacting to a positive signal without considering how often that signal appears even when the underlying idea is poor.

The clearest way to reason about this is with **natural frequencies**: imagine 100 cases and count.

**Kalahari Kitchens**, a fictional food company, knows that about **40%** of its new products succeed. It runs a market test that is fairly good: when a product will succeed, the test is positive **80%** of the time. But when a product will fail, the test still comes back positive **25%** of the time.

A new product tests positive. How likely is it to succeed?`,
            },
            {
              type: "table",
              caption: "Imagine 100 new products",
              headers: ["", "Will succeed (40)", "Will fail (60)", "Total"],
              rows: [
                ["Test positive", "40 × 80% = 32", "60 × 25% = 15", "47"],
                ["Test negative", "40 × 20% = 8", "60 × 75% = 45", "53"],
              ],
            },
            {
              type: "text",
              md: `Of the 47 products that test positive, 32 will succeed: **32 ÷ 47 ≈ 68%**. A positive test raises the chance of success from 40% to 68%, which is a meaningful improvement but far from certain. Many people would guess 80% or more, because they focus on the test's accuracy and forget the base rate.

A negative test lowers the chance of success to 8 ÷ 53 ≈ **15%**.

This is the logic of Bayes' theorem, but you don't need the formula. Counting through 100 or 1 000 imaginary cases gives the right answer and is easy to explain to colleagues.`,
            },
            {
              type: "callout",
              variant: "warning",
              title: "Rare events and false alarms",
              md: "When the base rate is low, even accurate tests produce mostly false alarms. If 2% of transactions are fraudulent and a fraud filter catches 90% of fraud while flagging 5% of legitimate transactions, then out of 1 000 transactions it flags 18 frauds and 49 legitimate ones. Most flagged transactions (about 73%) are innocent. Design processes accordingly, for example by verifying before blocking.",
            },
            {
              type: "reflection",
              key: "incomplete-base-rates",
              prompt: "Pick an estimate you or your team commonly make (project duration, conversion rate, deal win rate). What is the base rate from your own past data? How does it compare with the estimates usually made?",
            },
            {
              type: "takeaways",
              items: [
                "Start every estimate with the base rate: what usually happens in similar cases?",
                "Adjust from the base rate cautiously, for specific and concrete reasons.",
                "Update with new evidence in proportion, accounting for false positives.",
                "Use natural frequencies (imagine 100 cases) to reason clearly and explain your logic.",
              ],
            },
          ],
        },
        {
          id: "value-of-information",
          title: "When is more information worth it?",
          minutes: 13,
          blocks: [
            {
              type: "text",
              md: `"Let's get more data" sounds prudent. But research, pilots and expert reviews cost money and time, and they only add value if they could change your decision. The **value of information** tells you how much it's worth paying to reduce uncertainty.

### Start with perfect information

Return to Kalahari Kitchens. A new product launch would yield a net gain of **R4 million** if it succeeds (40% chance) and a net loss of **R1.5 million** if it fails (60% chance).`,
            },
            {
              type: "table",
              caption: "Expected value with and without perfect information",
              headers: ["", "Calculation", "Expected value"],
              rows: [
                ["Launch without testing", "40% × R4m + 60% × (−R1.5m)", "R0.70m"],
                ["Don't launch", "", "R0"],
                ["With perfect foresight (launch only the winners)", "40% × R4m + 60% × R0", "R1.60m"],
                ["Expected value of perfect information", "R1.60m − R0.70m", "R0.90m"],
              ],
            },
            {
              type: "text",
              md: `Even a crystal ball would be worth at most **R900 000**, because that's the most you could gain by avoiding the bad launches. Any research costing more than that isn't worth it, however good it is. This upper limit is a quick sanity check on any proposal to "do more research".

### Real tests are imperfect

Kalahari's actual market test (from the previous lesson) costs **R250 000**. It is positive 47% of the time, in which case the success chance rises to 68%; it is negative 53% of the time, with the success chance falling to 15%.`,
            },
            {
              type: "table",
              caption: "Should Kalahari pay for the test? (per 100 products)",
              headers: ["Test result", "What you'd do", "Expected outcome"],
              rows: [
                ["Positive (47%)", "Launch: a 32% share of all products succeed (+R4m each) and a 15% share fail (−R1.5m each)", "R1.28m − R0.225m = R1.055m"],
                ["Negative (53%)", "Don't launch (EV of launching would be 15% × R4m − 85% × R1.5m = −R0.675m)", "R0"],
                ["Expected value with the test", "", "R1.055m"],
                ["Value of the test", "R1.055m − R0.70m (launching without testing)", "R0.355m"],
                ["Test cost", "", "R0.25m"],
                ["Net benefit of testing", "", "+R0.105m"],
              ],
            },
            {
              type: "text",
              md: `The test is worth **R355 000** because it lets Kalahari avoid most of the losing launches. It costs R250 000, so it's worth doing, but only just. A more expensive test, or a less accurate one, wouldn't be.

### Rules of thumb

- **Information is only valuable if it could change the decision.** If you'd launch regardless of the result, the test is worth nothing.
- **Information is most valuable when you're close to the fence.** If the EV of launching is strongly positive or strongly negative, extra data rarely flips the decision.
- **Include the cost of delay.** A three-month study that delays a launch may cost more in lost sales than the information is worth.
- **Cheap, fast information often beats expensive, perfect information.** Five customer interviews this week may be worth more than a large survey next quarter.`,
            },
            {
              type: "scenario",
              title: "The request for more research",
              situation: `You're head of product at **Sunbird Mobile**, a mobile-data reseller. Your team proposes a new prepaid bundle. Your estimate: launching has an EV of **+R2.2 million**, with a downside of about **−R600 000** if take-up is poor. The marketing director asks for a **R700 000**, ten-week consumer study before deciding. During those ten weeks, the bundle would earn nothing, and a competitor is rumoured to be preparing something similar.`,
              question: "How should you respond?",
              options: [
                {
                  text: "Agree to the study. Ten weeks is not long, and research reduces risk.",
                  quality: "poor",
                  feedback: "The study costs more than the entire downside it protects against (R700 000 versus a possible R600 000 loss), before even counting ten weeks of lost sales and the competitive risk. With an EV strongly positive, it's very unlikely the study would change the decision. This is information that isn't worth its price.",
                },
                {
                  text: "Explain that the study costs more than the maximum loss it could prevent, and propose instead a two-week soft launch to a small customer segment, with clear criteria for scaling up or withdrawing.",
                  quality: "best",
                  feedback: "This applies value-of-information logic clearly and offers a better alternative: a fast, cheap test that generates real behavioural data, limits the downside and preserves speed against the competitor. Turning a launch into a two-way door beats paying for expensive certainty.",
                },
                {
                  text: "Ask for a cheaper version of the study, costing about R350 000.",
                  quality: "ok",
                  feedback: "A cheaper study is better, but it still delays the launch and is unlikely to change a strongly positive decision. The question isn't just the price of the information but whether any study is the right way to reduce this risk. A small live test gives better data faster.",
                },
                {
                  text: "Launch nationally immediately and skip any testing, because the EV is positive.",
                  quality: "ok",
                  feedback: "The logic that more research isn't worthwhile is right, and speed matters. But a short, low-cost soft launch would reduce the downside further with minimal delay. Positive EV supports acting, not necessarily acting at full scale on day one.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Information is valuable only if it could change your decision.",
                "The expected value of perfect information sets an upper limit on what any research is worth.",
                "Imperfect tests are worth less; calculate their value by asking what you'd do after each result.",
                "Include the cost of delay, and prefer fast, cheap tests when you're not close to the fence.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m2q1",
          prompt: "An investment has a 60% chance of gaining R500 000 and a 40% chance of losing R400 000. What is its expected value?",
          options: ["+R140 000", "+R100 000", "+R300 000", "−R160 000"],
          correctIndex: 0,
          explanation: "EV = 0.6 × R500 000 + 0.4 × (−R400 000) = R300 000 − R160 000 = +R140 000. Positive EV, but there's a 40% chance of a substantial loss, so survivability of the downside still needs checking.",
        },
        {
          id: "m2q2",
          prompt: "A bid costs R200 000 to prepare. If won, the contract is worth an expected R1.6 million in profit. What is the break-even win probability, below which bidding has negative expected value?",
          options: ["8%", "20%", "12.5%", "25%"],
          correctIndex: 2,
          explanation: "EV = p × R1.6m − R200 000 = 0 when p = R200 000 ÷ R1.6m = 12.5%. If you believe your chance of winning is comfortably above 12.5%, bidding has positive EV.",
        },
        {
          id: "m2q3",
          prompt: "Historically, 10% of a bank's small-business loan applicants default. A scoring model flags 80% of eventual defaulters, but also flags 20% of applicants who will repay. An applicant is flagged. Roughly what is the chance they will default?",
          options: ["80%", "50%", "20%", "31%"],
          correctIndex: 3,
          explanation: "Imagine 100 applicants: 10 will default, and 8 of them are flagged. Of 90 who repay, 18 are flagged. Of 26 flagged applicants, 8 will default: 8 ÷ 26 ≈ 31%. The low base rate means most flagged applicants will actually repay.",
        },
        {
          id: "m2q4",
          prompt: "Launching a product has an expected value of R1 million. With perfect information, you could avoid all failed launches and the expected value would rise to R1.8 million. A research agency offers a highly accurate study for R950 000. What should you conclude?",
          options: [
            "Commission it, because it is highly accurate",
            "Don't commission it: even perfect information is worth only R800 000, and this study is imperfect",
            "Commission it, because R950 000 is less than R1.8 million",
            "It depends only on how long the study takes",
          ],
          correctIndex: 1,
          explanation: "The expected value of perfect information is R1.8m − R1m = R800 000. No study can be worth more than that, and an imperfect study is worth less. At R950 000, it can't pay for itself.",
        },
      ],
    },
    {
      id: "judgement-and-bias",
      title: "Judgement, Bias and Better Group Decisions",
      summary: "Even good tools fail if the inputs are distorted. Learn the biases that most affect business judgement, how pre-mortems and structured challenge counter them, and how to make better decisions as a group.",
      lessons: [
        {
          id: "biases-that-distort-judgement",
          title: "The biases that distort business judgement",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Everyone's judgement is shaped by predictable mental shortcuts. They help us decide quickly in everyday life, but they distort high-stakes business decisions in consistent ways. Knowing about biases doesn't make you immune; research suggests we are much better at spotting them in others than in ourselves. What helps is **building processes that counter them**.`,
            },
            {
              type: "table",
              caption: "Six biases that commonly affect business decisions, with countermeasures",
              headers: ["Bias", "What it looks like", "Countermeasure"],
              rows: [
                ["Overconfidence", "Estimates with ranges far too narrow; \"I'm 90% sure\" about things that turn out right 60% of the time", "Give ranges, not points; check against base rates; track your forecast accuracy"],
                ["Confirmation bias", "Seeking and remembering evidence that supports the favoured option", "Assign someone to make the case against; write down what would change your mind"],
                ["Anchoring", "The first number mentioned (last year's budget, the vendor's quote) dominates the estimate", "Form independent estimates before seeing the anchor; build estimates bottom-up"],
                ["Availability", "Judging likelihood by how easily examples come to mind, such as a recent dramatic failure", "Ask for the data: how often does this actually happen?"],
                ["Optimism and planning fallacy", "Underestimating costs and timelines for our own projects", "Use reference-class forecasting from past similar projects"],
                ["Groupthink", "Teams converge quickly; dissent feels disloyal", "Collect individual views before discussion; leaders speak last"],
              ],
            },
            {
              type: "text",
              md: `### Overconfidence and ranges

Overconfidence is perhaps the most costly bias in business, because it makes everything else look less risky. A simple test: ask a team for a range they're **90% confident** contains next year's sales. Typically, the actual result falls outside those ranges far more than 10% of the time. The ranges are too narrow.

A practical fix is to **widen your ranges deliberately** and to ask two questions separately: "What's the lowest plausible value?" and "What's the highest?" Considering each extreme on its own tends to produce more honest ranges than starting from a central guess.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Anchoring in a budget meeting",
              md: "In a planning meeting at a logistics firm, the CFO opens by saying: \"Last year we spent R4.2 million on fleet maintenance.\" Every manager's estimate for next year then falls between R4.0 and R4.6 million, although the fleet is now two years older and 20% larger. A bottom-up estimate (vehicles × age-based maintenance cost) comes out at R5.3 million. The anchor quietly underbudgeted the year by over R700 000.",
            },
            {
              type: "callout",
              variant: "tip",
              title: "Keep a forecast record",
              md: "Write down your important predictions with a probability (\"70% chance we close this deal by June\") and check them later. Over time, you'll see whether your 70% predictions come true about 70% of the time. Few habits improve judgement faster.",
            },
            {
              type: "reflection",
              key: "incomplete-bias-self",
              prompt: "Which of the six biases do you think most affects your own decisions at work? Describe a recent example, and one countermeasure you could build into your process.",
            },
            {
              type: "takeaways",
              items: [
                "Biases are predictable; knowing about them is not enough, so build processes that counter them.",
                "Overconfidence makes ranges too narrow; widen them and consider extremes separately.",
                "Counter anchoring with independent, bottom-up estimates.",
                "Counter groupthink by collecting individual views before discussion and having leaders speak last.",
              ],
            },
          ],
        },
        {
          id: "pre-mortems-and-challenge",
          title: "Pre-mortems and structured challenge",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `A post-mortem asks why a project failed after it has failed. A **pre-mortem**, a technique developed by psychologist Gary Klein, asks the same question *before* the project starts, while there is still time to act.

The trick is in the framing. Asking "What could go wrong?" invites polite, hedged answers. Asking people to imagine that the project **has already failed** and explain why makes it easier to voice concerns, because they're explaining a "fact" rather than criticising a plan.`,
            },
            {
              type: "framework",
              title: "Running a 45-minute pre-mortem",
              steps: [
                { name: "Set the scene (5 min)", description: "\"It's 18 months from now. The project has failed badly. It's embarrassing. What happened?\"" },
                { name: "Write independently (10 min)", description: "Everyone writes down as many plausible reasons for the failure as they can, alone and in silence. This prevents the first speaker anchoring the group." },
                { name: "Share round-robin (15 min)", description: "Go around the room, one reason per person at a time, until all are listed. The leader contributes last." },
                { name: "Prioritise (5 min)", description: "Vote on the reasons that are most likely and most damaging." },
                { name: "Act (10 min)", description: "For the top three to five, agree a mitigation, an early-warning signal and an owner. Update the plan." },
              ],
            },
            {
              type: "callout",
              variant: "example",
              title: "What a pre-mortem found",
              md: `A fictional insurer, **Mvelo Life**, ran a pre-mortem on its plan to sell funeral policies through a partner retail chain. Imagined failure reasons included:

- Store staff weren't incentivised to sell policies, so they didn't. (*Mitigation:* a per-policy incentive and in-store targets.)
- Customers couldn't complete sign-up in the queue. (*Mitigation:* a two-minute sign-up with follow-up by SMS.)
- High lapse rates after three months. (*Early warning:* monthly lapse tracking; *mitigation:* a debit-order reminder process.)

None of these were in the original business case. Each was cheap to address before launch and expensive afterwards.`,
            },
            {
              type: "text",
              md: `### Other forms of structured challenge

- **Devil's advocate:** assign one person to argue against the favoured option. Rotate the role so it isn't personal.
- **Red team:** for major decisions, a separate small group builds the strongest possible case against the plan or attacks its assumptions.
- **Consider the opposite:** before deciding, ask "What would have to be true for the other option to be better?" Then check whether those things might be true.

All of these work by making dissent a **task**, not a personal risk.`,
            },
            {
              type: "scenario",
              title: "The pre-mortem nobody wants",
              situation: `You're leading a project team at **Ilanga Bank** that will launch a new SME lending app in four weeks. The project is on time, the executive sponsor is enthusiastic, and the team is proud of its work. You propose a pre-mortem.

A senior team member objects: "We're four weeks out. Raising doubts now will damage morale and spook the sponsor. We've tested it thoroughly."`,
              question: "How do you proceed?",
              options: [
                {
                  text: "Drop the idea. Team morale matters, and the project has been thoroughly tested.",
                  quality: "poor",
                  feedback: "Testing checks whether the app works as designed; a pre-mortem checks whether the design and launch plan will succeed in the real world. Four weeks out is exactly when cheap fixes are still possible. Avoiding it to protect morale risks a far bigger blow if the launch fails.",
                },
                {
                  text: "Run it anyway, framed positively: \"We're in good shape, so let's stress-test the launch while there's still time to fix things cheaply.\" Keep it to 45 minutes, focus on actions, and share the mitigations with the sponsor as evidence of a well-managed launch.",
                  quality: "best",
                  feedback: "This addresses the concern directly. Framing the pre-mortem as a sign of strength rather than doubt protects morale, the strict time limit keeps it focused, and presenting the outcomes as mitigations reassures the sponsor. Strong teams welcome this kind of challenge.",
                },
                {
                  text: "Ask each team member to email you their concerns privately instead.",
                  quality: "ok",
                  feedback: "Private input avoids some social pressure, and that's a good instinct. But you lose the energy of building on each other's ideas and the shared commitment to mitigations. A well-structured pre-mortem already includes independent writing first, giving you both benefits.",
                },
                {
                  text: "Escalate to the sponsor and ask them to mandate the pre-mortem.",
                  quality: "ok",
                  feedback: "It would get the session held, but mandating it over the team's objection may make people defensive, which reduces the quality of input. Persuading the team by reframing the purpose is likely to give better results.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "A pre-mortem imagines the project has failed and asks why, making concerns easier to raise.",
                "Write independently first, share round-robin, then prioritise and assign mitigations.",
                "Devil's advocates, red teams and \"consider the opposite\" make dissent a task, not a personal risk.",
                "Frame challenge as a sign of a strong, well-managed plan, not as doubt.",
              ],
            },
          ],
        },
        {
          id: "deciding-as-a-group",
          title: "Deciding well as a group",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Groups can make much better decisions than individuals because they pool knowledge and catch each other's errors. They can also make much worse ones: amplifying the views of the most senior or confident person, converging too early, or diffusing responsibility so that nobody really decides.

The difference lies mostly in **process**.`,
            },
            {
              type: "framework",
              title: "Five practices for better group decisions",
              steps: [
                { name: "Clarify who decides", description: "Before discussion, be explicit: is this a consensus decision, a vote, or one person's decision after consulting others? Ambiguity here causes more conflict than disagreement about substance." },
                { name: "Gather independent views first", description: "Ask people to submit estimates or recommendations before the meeting. Averaging independent estimates is usually more accurate than a discussed consensus." },
                { name: "Separate idea generation from evaluation", description: "First widen the options, then narrow them. Judging ideas as they emerge kills the unusual ones." },
                { name: "Invite dissent explicitly", description: "Ask: \"Who sees this differently?\" or \"What are we missing?\" Thank people for disagreeing, especially when they're junior." },
                { name: "Disagree and commit", description: "Once a decision is made, everyone supports its execution, even those who argued against it, with an agreed point to review if the evidence changes." },
              ],
            },
            {
              type: "callout",
              variant: "insight",
              title: "Why leaders should speak last",
              md: "When the most senior person states a view early, others tend to adjust towards it, consciously or not. The information the group could have pooled is lost. Leaders who ask for others' views first, and genuinely listen, get far more information and better decisions.",
            },
            {
              type: "callout",
              variant: "example",
              title: "Independent estimates in practice",
              md: `A sales leadership team at a building-supplies firm needs to forecast demand for a new product line. Instead of debating in the room, each of five regional managers privately submits a low, likely and high estimate.

The estimates for the likely case range from 6 000 to 14 000 units, with an average of 9 400. The discussion then focuses on *why* the estimates differ so much. One manager knows about a large housing project in her region; another has heard of a competitor's price cut. The final forecast (9 000, with a range of 6 500 to 12 000) is better informed than any individual's view, and the wide range is itself useful information for stock planning.`,
            },
            {
              type: "scenario",
              title: "The silent meeting",
              situation: `You chair a monthly investment committee at **Karoo Mining Services**. Today's decision: whether to buy a R14 million drilling rig. The CEO attends, and at the start says: "I think this is a no-brainer, but let's hear the views." Two managers enthusiastically agree. The rest are quiet.

You know from an earlier conversation that the maintenance manager has concerns about spare-part availability for this rig model.`,
              question: "What do you do as chair?",
              options: [
                {
                  text: "Call the vote. With the CEO and two managers in favour, the outcome is clear.",
                  quality: "poor",
                  feedback: "Silence after a senior person speaks isn't agreement; it's often deference. You know there's an important concern unvoiced. Calling the vote now would lock in a R14 million decision without key information.",
                },
                {
                  text: "Ask everyone to write down their top concern and their recommendation, then go around the table, starting with the most junior. Make sure the maintenance manager's point about spare parts is examined.",
                  quality: "best",
                  feedback: "This resets the process after the CEO's anchor. Written, independent views first, and junior people speaking before senior ones, bring out the information the group needs. The spare-parts issue may be manageable or may be decisive; either way, it needs to be on the table before R14 million is committed.",
                },
                {
                  text: "Raise the spare-parts concern yourself, on the maintenance manager's behalf.",
                  quality: "ok",
                  feedback: "Getting the issue raised is important, and doing so protects the manager. But it signals that dissent must come through the chair, and other unvoiced concerns may remain hidden. Fixing the process surfaces more than one issue.",
                },
                {
                  text: "Ask the CEO privately afterwards whether the decision could be postponed for more analysis.",
                  quality: "ok",
                  feedback: "This avoids a public confrontation but delays a decision without improving the group process. Next month, the same dynamics will play out. Better to adjust the process in the room, constructively, now.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Clarify who decides before the discussion starts.",
                "Collect independent views first; averaging them is usually more accurate than debating to consensus.",
                "Leaders should speak last, and chairs should invite dissent explicitly.",
                "Once decided, disagree and commit, with an agreed point to review the evidence.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m3q1",
          prompt: "A team's forecast ranges, meant to be 90% confident, contained the actual result only 55% of the time last year. What does this indicate, and what is the best fix?",
          options: [
            "The forecasts were too pessimistic; raise the central estimates",
            "Overconfidence: the ranges were too narrow, so widen them and consider extremes separately",
            "Bad luck: the year was unusual",
            "Anchoring: use last year's numbers as the starting point",
          ],
          correctIndex: 1,
          explanation: "When 90% ranges capture the outcome far less than 90% of the time, the ranges are too narrow, a classic sign of overconfidence. Thinking about the lowest and highest plausible values separately produces more honest ranges.",
        },
        {
          id: "m3q2",
          prompt: "What is the main reason a pre-mortem asks people to imagine the project has already failed?",
          options: [
            "To lower expectations before launch",
            "To identify who will be accountable if it fails",
            "To estimate the cost of failure",
            "To make it psychologically easier to raise concerns, since people are explaining a \"fact\" rather than criticising the plan",
          ],
          correctIndex: 3,
          explanation: "The imagined failure reframes concerns as explanations rather than objections, which makes them easier to voice. It surfaces risks that polite \"what could go wrong?\" questions often miss.",
        },
        {
          id: "m3q3",
          prompt: "A manager starts a budgeting workshop by saying, \"Last year we spent R2 million on training.\" What bias is most at risk, and how should the workshop be designed instead?",
          options: [
            "Availability; show recent examples of training success",
            "Confirmation bias; assign a devil's advocate",
            "Anchoring; have people build estimates from needs (people × programmes × cost) before seeing last year's figure",
            "Groupthink; take a vote",
          ],
          correctIndex: 2,
          explanation: "The R2 million figure will anchor everyone's estimates, even if needs have changed. Building estimates bottom-up from actual requirements before revealing the anchor gives a more accurate budget.",
        },
        {
          id: "m3q4",
          prompt: "After a vigorous debate, a director's preferred option is chosen over a regional manager's objection. What does \"disagree and commit\" require from the regional manager?",
          options: [
            "Fully support execution of the decision, while the team agrees a point at which the evidence will be reviewed",
            "Continue arguing against the decision until the evidence proves them right",
            "Support the decision publicly but delay implementation in their region",
            "Resign from the project team",
          ],
          correctIndex: 0,
          explanation: "Disagree and commit means voicing dissent fully during the decision, then backing the agreed decision wholeheartedly in execution. An agreed review point keeps the door open if evidence changes, without half-hearted implementation in the meantime.",
        },
      ],
    },
    {
      id: "managing-risk",
      title: "Managing Risk and Keeping Options Open",
      summary: "Turn uncertainty into managed risk: assess likelihood and impact, choose how to respond to each risk, stage commitments to keep options open, set clear triggers, and learn systematically from your decisions.",
      lessons: [
        {
          id: "assessing-and-responding-to-risk",
          title: "Assessing and responding to risk",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `Once you've decided to proceed with something uncertain, the job shifts from choosing to managing. The core questions are simple: **what could go wrong, how likely is it, how bad would it be, and what will we do about it?**

The standard tool is a **likelihood-impact assessment**. Where possible, put numbers on both, because "medium likelihood, high impact" means different things to different people. Multiplying probability by impact gives an **expected loss**, which helps rank risks.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Risk register: Ilanga Solar Installers",
              md: "Ilanga Solar Installers (fictional) has won an R8 million contract to install rooftop solar at a shopping centre over six months. The project manager lists the main risks.",
            },
            {
              type: "table",
              caption: "Quantified risk register",
              headers: ["Risk", "Likelihood", "Impact if it happens", "Expected loss", "Response"],
              rows: [
                ["Imported panels delayed at port", "40%", "R300 000 (penalties, idle crew)", "R120 000", "Reduce: order 6 weeks early; identify a local backup supplier"],
                ["Rand weakens before panels are paid for", "30%", "R500 000", "R150 000", "Transfer: buy forward currency cover through the bank"],
                ["Serious injury working at height", "5%", "R2 000 000+ (and human cost)", "R100 000", "Reduce and transfer: safety training, harness checks, insurance"],
                ["Client pays late or defaults on final payment", "10%", "R1 200 000", "R120 000", "Reduce: milestone payments; credit check; retention terms"],
                ["Minor design changes requested", "60%", "R50 000", "R30 000", "Accept: include in contingency"],
              ],
            },
            {
              type: "text",
              md: `### Four ways to respond

- **Avoid:** change the plan so the risk no longer applies (for example, don't take on work at heights you're not equipped for).
- **Reduce:** lower the likelihood or the impact (early orders, training, milestone payments).
- **Transfer:** move the financial impact to someone else (insurance, forward currency cover, contract terms).
- **Accept:** for small risks, budget a contingency and move on.

### Expected loss isn't everything

The injury risk has a lower expected loss than the currency risk, but it deserves *more* attention. A low-probability, high-impact risk can threaten the survival of the business and involves human harm that no number captures. Ask two questions of every risk: **what is the expected loss?** and **could we survive the worst case?** Any risk that fails the second test needs a response, whatever its expected loss.`,
            },
            {
              type: "callout",
              variant: "tip",
              title: "Set a contingency based on the register",
              md: "Adding up expected losses for the risks you accept or only partly mitigate gives a reasoned contingency, rather than an arbitrary 10%. Here, the residual expected losses after mitigation might be around R200 000 to R250 000, or roughly 3% of the contract value.",
            },
            {
              type: "scenario",
              title: "The forward cover debate",
              situation: `At Ilanga Solar, the finance manager proposes buying forward currency cover for the R3.2 million panel order, which would cost about **R45 000** in bank fees and pricing. The project manager objects: "The rand might strengthen, and then we'd have paid R45 000 for nothing. The expected loss is only R150 000 anyway."

Ilanga's net profit on the whole contract is forecast at **R720 000**.`,
              question: "Who is right, and why?",
              options: [
                {
                  text: "The project manager. Paying R45 000 for something that might not happen is wasteful.",
                  quality: "poor",
                  feedback: "Insurance-style costs always look wasteful when the bad outcome doesn't happen. The question is whether the protection is worth it before you know the outcome. A R500 000 currency loss would wipe out about 70% of the contract profit. Paying R45 000 to avoid that is a reasonable trade, especially as it costs less than a third of the expected loss.",
                },
                {
                  text: "The finance manager. The cover costs R45 000, well below the R150 000 expected loss, and it protects against a hit that would wipe out most of the contract's profit.",
                  quality: "best",
                  feedback: "Correct on both tests. The cost of the hedge is lower than the expected loss, and it protects against an outcome that would badly damage the project's economics. Giving up the chance of a currency windfall is a fair price for certainty when your business is installing solar, not speculating on the rand.",
                },
                {
                  text: "Neither. Ilanga should pass the currency risk to the client by repricing the contract.",
                  quality: "ok",
                  feedback: "Transferring risk through contract terms is a valid strategy, but the contract has already been signed at a fixed price. Reopening it would damage the relationship. It's a good lesson for future contracts, but not the answer now.",
                },
                {
                  text: "Buy cover for half the order, to split the difference.",
                  quality: "ok",
                  feedback: "Partial hedging is a legitimate technique when you have a view on the currency or want to keep some upside. But there's no particular reason here to keep half the exposure, and a R250 000 loss would still take a large bite out of profit. Splitting the difference is not the same as reasoning about it.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Quantify likelihood and impact where possible; expected loss = probability × impact.",
                "Respond to each risk by avoiding, reducing, transferring or accepting it.",
                "Ask whether you could survive the worst case; low-probability, high-impact risks need attention regardless of expected loss.",
                "Base contingencies on the residual risks in the register, not on an arbitrary percentage.",
              ],
            },
          ],
        },
        {
          id: "keeping-options-open",
          title: "Staging, options and triggers",
          minutes: 12,
          blocks: [
            {
              type: "text",
              md: `The most powerful way to manage uncertainty is often not to predict better, but to **structure decisions so you can respond as the future becomes clearer**. Instead of one big commitment, you make a series of smaller ones, each buying information and the right (but not the obligation) to do more.

Finance calls these **real options**: the right to expand, delay, switch or abandon a project. Options have value precisely because the future is uncertain. The more uncertain it is, the more an option is worth.`,
            },
            {
              type: "callout",
              variant: "example",
              title: "Northgate Cold Storage: build big, or build to expand?",
              md: `Northgate (fictional) needs more cold-storage capacity near Johannesburg. Demand forecasts are uncertain.

- **Option 1:** Build a 10 000 m² facility now for **R60 million**.
- **Option 2:** Build 6 000 m² now for **R40 million**, plus **R3 million** for foundations and services sized for future expansion. Expanding later costs **R24 million**.

Option 2 costs R7 million more in total if Northgate eventually builds the full 10 000 m² (R67 million vs R60 million). But if demand disappoints, Northgate never spends the extra R24 million and avoids R20 million of idle space.`,
            },
            {
              type: "table",
              caption: "Comparing the two strategies (simplified, ignoring timing)",
              headers: ["Scenario", "Probability", "Option 1 cost", "Option 2 cost"],
              rows: [
                ["Strong demand: full capacity needed", "50%", "R60m", "R67m (expand in year 3)"],
                ["Weak demand: 6 000 m² is enough", "50%", "R60m (40% idle)", "R43m"],
                ["Expected cost", "", "R60m", "R55m"],
              ],
            },
            {
              type: "text",
              md: `Option 2 has a lower expected cost (0.5 × R67m + 0.5 × R43m = R55m), and its worst case is much easier to live with. The R3 million for expansion-ready foundations is the **price of the option**, and here it is well worth paying.

Real decisions involve more nuance: building later may cost more due to inflation, and having capacity ready may win business that would otherwise be lost. But the principle holds: **when uncertainty is high, pay a little for flexibility.**

### Setting triggers in advance

Staging only works if you know when to take the next step. Before you start, define **triggers** (sometimes called signposts or tripwires): specific, observable conditions that will prompt a decision.

- *Expand trigger:* "If occupancy exceeds 85% for three consecutive months, begin the expansion."
- *Stop trigger:* "If the pilot converts fewer than 4% of leads after 90 days, we stop."
- *Review trigger:* "If the rand moves more than 10% against the dollar, we review pricing."

Triggers agreed in advance are far more objective than decisions made in the moment, when sunk costs and hopes cloud judgement.`,
            },
            {
              type: "scenario",
              title: "Designing the roll-out",
              situation: `You're leading the launch of a new self-service kiosk at **Mzansi Quick Serve**, a fast-food chain with 120 outlets. A pilot at four outlets showed a 9% rise in average order value, but the outlets were selected by the project team and are in affluent areas. Rolling out to all 120 outlets would cost **R36 million**. The board wants a recommendation.`,
              question: "What roll-out plan do you recommend?",
              options: [
                {
                  text: "Roll out to all 120 outlets now to capture the 9% uplift as quickly as possible.",
                  quality: "poor",
                  feedback: "The pilot evidence is promising but weak: four hand-picked outlets in affluent areas aren't representative. Committing R36 million on that basis turns a decision that could be staged into a one-way door. If uplift is much lower in other areas, the money is spent.",
                },
                {
                  text: "Run a second wave of 20 outlets chosen to represent the full mix of locations, with pre-agreed triggers: scale to all outlets if uplift exceeds 5% across the wave, stop or redesign if it's below 2%.",
                  quality: "best",
                  feedback: "This buys better information at moderate cost (about R6 million) and keeps the option to scale or stop. A representative sample corrects the pilot's selection bias, and pre-agreed triggers make the next decision objective. It's the textbook way to manage uncertainty in a roll-out.",
                },
                {
                  text: "Repeat the four-outlet pilot for another six months to confirm the result.",
                  quality: "ok",
                  feedback: "More time adds some information, but the problem with the pilot isn't its length; it's that the outlets aren't representative. Repeating it in the same places mostly confirms what you already know.",
                },
                {
                  text: "Roll out to the 40 highest-revenue outlets, where the uplift is likely to be highest.",
                  quality: "ok",
                  feedback: "Prioritising the best opportunities is sensible staging and might be a good first wave commercially. But it leaves you knowing little about the other 80 outlets, so the next decision will be as uncertain as this one. Including a representative mix gives you both value and learning.",
                },
              ],
            },
            {
              type: "takeaways",
              items: [
                "Structure big decisions as a series of smaller commitments that buy information.",
                "Real options (to expand, delay, switch or abandon) are more valuable when uncertainty is high.",
                "Paying a modest premium for flexibility is often worth it.",
                "Agree specific expand, stop and review triggers in advance.",
              ],
            },
          ],
        },
        {
          id: "learning-from-decisions",
          title: "Communicating uncertainty and learning from decisions",
          minutes: 11,
          blocks: [
            {
              type: "text",
              md: `Two final skills separate good decision-makers from great ones: communicating uncertainty clearly to the people who rely on your judgement, and learning systematically from each decision.

### Communicating uncertainty

Executives often ask for "the number". Giving a single figure for an uncertain estimate hides important information and sets you up to be "wrong". But a vague answer ("it depends") isn't useful either.

A clear format is: **a best estimate, a range, the key driver of uncertainty, and what you'll do about it.**

> "Our best estimate is R12 million in year-one sales, with a realistic range of R8 to R15 million. The main uncertainty is how many existing customers switch to the new plan; we'll know much more after the first 60 days, and we've set a review at that point."

Avoid vague probability words. Research shows people interpret "likely" anywhere from about 55% to 90%. If the probability matters, say it in numbers: "roughly a 70% chance".`,
            },
            {
              type: "table",
              caption: "Weak versus strong communication of uncertainty",
              headers: ["Weak", "Strong"],
              rows: [
                ["\"Sales will be R12 million.\"", "\"Best estimate R12 million, range R8 to R15 million.\""],
                ["\"It's likely we'll win the contract.\"", "\"I'd put it at about 60%. We're stronger on price; the competitor has the incumbent advantage.\""],
                ["\"There are some risks.\"", "\"The biggest risk is supplier delay: about a 30% chance, which would cost around R400 000. We've lined up a backup supplier.\""],
                ["\"We need more data before we can say.\"", "\"We can decide now. The extra data wouldn't change the recommendation, but we'll review at 90 days.\""],
              ],
            },
            {
              type: "text",
              md: `### Keeping a decision journal

Memory is unreliable and hindsight rewrites the past. A **decision journal** captures, at the time of the decision, the information you need to learn from it later. It takes ten minutes for significant decisions.`,
            },
            {
              type: "framework",
              title: "Decision journal entry",
              steps: [
                { name: "The decision and the options", description: "What you decided and what alternatives you considered." },
                { name: "What you knew and didn't know", description: "Key facts, key uncertainties and the main assumptions." },
                { name: "Your expectations", description: "What you expect to happen, with probabilities and ranges." },
                { name: "Your reasoning", description: "Why you chose this option, including the trade-offs you accepted." },
                { name: "Review date and triggers", description: "When you will look back, and what signals would prompt an earlier review." },
              ],
            },
            {
              type: "scenario",
              title: "The CEO wants one number",
              situation: `You're the commercial manager at **Atlantic Seafoods**, a fishing and processing company in Saldanha Bay. You're presenting a forecast for a new export contract to the CEO, who says: "Just give me one number for revenue next year. I need it for the board."

Your analysis gives a best estimate of **R48 million**, with a realistic range of **R36 to R58 million**, driven mainly by catch quotas that won't be confirmed for four months.`,
              question: "What do you say?",
              options: [
                {
                  text: "\"R48 million.\" The CEO asked for one number, and you shouldn't overcomplicate things.",
                  quality: "ok",
                  feedback: "It answers the question, but the board will treat R48 million as a commitment. If quotas come in low, revenue could be R12 million below, and you and the CEO will appear to have missed a forecast rather than having faced a known uncertainty. A sentence of context protects everyone.",
                },
                {
                  text: "\"I can't give a single number because it depends on quotas.\"",
                  quality: "poor",
                  feedback: "This is technically true but unhelpful. The CEO has a real need. Refusing to commit to an estimate looks evasive and leaves the CEO to make up their own number.",
                },
                {
                  text: "\"R48 million is our best estimate. For planning, I'd use R40 million, as there's real risk on catch quotas, which we'll know in four months. Range: R36 to R58 million.\"",
                  quality: "best",
                  feedback: "This gives the CEO a clear number, plus a prudent planning figure and the reason for the uncertainty, in three short sentences. It tells the board when the uncertainty will resolve. That is what decision-makers need, and it protects your credibility whichever way quotas fall.",
                },
                {
                  text: "\"R36 million.\" Give the conservative figure, so you'll beat it.",
                  quality: "poor",
                  feedback: "Deliberately low forecasts (sandbagging) distort the board's decisions on investment, staffing and cash, and once discovered, they destroy trust in your numbers. Give an honest estimate and make the uncertainty explicit.",
                },
              ],
            },
            {
              type: "reflection",
              key: "incomplete-decision-journal",
              prompt: "Write a short decision journal entry for a decision you're facing now: options, key uncertainties, your expectation with a probability, your reasoning, and a review date.",
            },
            {
              type: "takeaways",
              items: [
                "Communicate uncertainty as a best estimate, a range, the key driver, and what you'll do about it.",
                "Use numbers, not vague words like \"likely\", when probabilities matter.",
                "Keep a decision journal so you can learn from process, not just outcomes.",
                "Never sandbag forecasts; honest estimates with explicit ranges build lasting credibility.",
              ],
            },
          ],
        },
      ],
      quiz: [
        {
          id: "m4q1",
          prompt: "A risk has a 2% chance of occurring and would cost R25 million, which is more than the company's annual profit. Another has a 50% chance of costing R800 000. Which statement is correct?",
          options: [
            "The second risk should be the priority because it is far more likely to happen",
            "Both can simply be accepted, because neither expected loss exceeds R1 million",
            "Neither needs a response until there are signs it is about to happen",
            "The first risk needs a response because the business might not survive it, even though its expected loss is similar to the second",
          ],
          correctIndex: 3,
          explanation: "Expected losses are R500 000 (2% × R25m) and R400 000 (50% × R800 000), so they're similar. But the first could threaten the company's survival, so it needs a response (avoid, reduce or transfer) regardless of expected loss. Ask both questions: expected loss, and could we survive the worst case?",
        },
        {
          id: "m4q2",
          prompt: "Buying an insurance policy to cover potential damage to equipment is an example of which risk response?",
          options: ["Transfer", "Avoid", "Reduce", "Accept"],
          correctIndex: 0,
          explanation: "Insurance transfers the financial impact of a risk to another party in exchange for a premium. It doesn't reduce the likelihood of damage, so it's often combined with reduction measures such as maintenance.",
        },
        {
          id: "m4q3",
          prompt: "A company can build a plant at full size for R80 million, or at 60% size for R55 million with an option to expand later for R35 million. Demand has a 40% chance of needing full capacity. What is the expected cost of the staged approach?",
          options: ["R80 million", "R69 million", "R90 million", "R55 million"],
          correctIndex: 1,
          explanation: "Staged: 40% × (R55m + R35m) + 60% × R55m = R36m + R33m = R69m. That compares with R80 million for building full size now, so the option to expand is worth paying for here, even though building in stages costs more (R90 million) if full capacity is eventually needed.",
        },
        {
          id: "m4q4",
          prompt: "Which is the best example of a pre-agreed decision trigger?",
          options: [
            "\"We'll review progress regularly.\"",
            "\"We'll stop if things aren't going well.\"",
            "\"We'll expand when the time is right.\"",
            "\"If monthly active users fall below 3 000 for two consecutive months, we will pause marketing spend and review the product.\"",
          ],
          correctIndex: 3,
          explanation: "A good trigger is specific, observable and agreed in advance, with a defined action. The others are vague and leave the decision to be made in the moment, when sunk costs and optimism cloud judgement.",
        },
      ],
    },
  ],
  finalAssessment: {
    passMarkPct: 70,
    questions: [
      {
        id: "fq1",
        prompt: "Two managers each approved a new supplier. Manager A checked references, ran a small trial order and negotiated an exit clause; the supplier later failed. Manager B did no checks; the supplier performed well. Which is the most accurate assessment?",
        options: [
          "Manager B made the better decision, because the outcome was better",
          "Manager A made the better decision; the outcome was bad luck, and the exit clause limited the damage",
          "Both decisions were equally good, because both suppliers were approved",
          "Neither can be assessed without the full financial results",
        ],
        correctIndex: 1,
        explanation: "Judge decisions on process and the information available at the time. A's process was sound and included a way to limit losses. B got lucky; rewarding that would encourage risky shortcuts.",
      },
      {
        id: "fq2",
        prompt: "A company must choose between signing a 10-year exclusive distribution agreement and running a 6-month non-exclusive trial with the same distributor. Market response is uncertain. What principle best guides the choice?",
        options: [
          "Longer agreements always secure better terms",
          "Exclusive agreements build stronger partnerships",
          "The decision should be delegated to the sales team",
          "When uncertainty is high, prefer the more reversible option unless the extra commitment buys significantly better value",
        ],
        correctIndex: 3,
        explanation: "The 10-year exclusive agreement is a one-way door. With high uncertainty, the flexibility of the trial is valuable. The trade-off is whether the long agreement offers enough extra value to justify giving up that flexibility.",
      },
      {
        id: "fq3",
        prompt: "A tender costs R400 000 to prepare. If won (30% chance), there's an 80% chance of R3 million profit and a 20% chance of a R1 million loss. What is the expected value of bidding?",
        options: ["+R260 000", "+R320 000", "+R500 000", "−R40 000"],
        correctIndex: 0,
        explanation: "EV if won = 0.8 × R3m + 0.2 × (−R1m) = R2.4m − R0.2m = R2.2m. EV of bidding = 0.3 × R2.2m − R0.4m = R0.66m − R0.4m = +R260 000. +R320 000 ignores the possible loss on the project.",
      },
      {
        id: "fq4",
        prompt: "For the same tender (bid cost R400 000, EV if won R2.2 million), what win probability makes bidding break even?",
        options: ["About 30%", "About 13%", "About 18%", "About 22%"],
        correctIndex: 2,
        explanation: "Break-even when p × R2.2m = R0.4m, so p = 0.4 ÷ 2.2 ≈ 18%. If the team believes its chances are well above 18%, bidding is worthwhile; if it's close, the decision is marginal.",
      },
      {
        id: "fq5",
        prompt: "Of a firm's past job candidates, 25% became strong performers. A new assessment identifies 80% of future strong performers, but also passes 30% of those who won't be. A candidate passes. Roughly how likely are they to become a strong performer?",
        options: ["80%", "25%", "47%", "70%"],
        correctIndex: 2,
        explanation: "Imagine 100 candidates: 25 strong, of whom 20 pass; 75 not strong, of whom 22.5 pass. Of 42.5 who pass, 20 are strong: 20 ÷ 42.5 ≈ 47%. The assessment helps (25% to 47%), but a pass is far from a guarantee.",
      },
      {
        id: "fq6",
        prompt: "A project team estimates a system migration will take 6 months. Their last four similar migrations took 9, 11, 8 and 10 months. They say this time is different because \"we've learned from the past\". What is the best planning assumption?",
        options: [
          "Plan closer to 9 or 10 months, unless the team can name specific, concrete changes that justify a shorter time",
          "6 months, because the team knows the project best",
          "12 months, to be safe",
          "7.5 months, halfway between the estimate and the past average",
        ],
        correctIndex: 0,
        explanation: "The base rate (average 9.5 months) is the best starting point. Adjust from it only for specific, verifiable reasons. \"We've learned\" is what most teams say, which is why the planning fallacy is so persistent.",
      },
      {
        id: "fq7",
        prompt: "Launching a service has an EV of R600 000 (55% chance of +R2m, 45% chance of −R1.11m). What is the most you should pay for perfect information about whether it will succeed?",
        options: ["R1.1 million", "R2 million", "R600 000", "About R500 000"],
        correctIndex: 3,
        explanation: "With perfect information you'd launch only if it will succeed: EV = 0.55 × R2m = R1.1m. EVPI = R1.1m − R0.6m = R500 000. Any real (imperfect) research is worth less than this.",
      },
      {
        id: "fq8",
        prompt: "In a strategy meeting, the CEO opens with her preferred option and asks for views. Nobody disagrees. As facilitator, which action most improves the decision?",
        options: [
          "Thank everyone for their alignment and record the decision",
          "Ask everyone to write down their main concern and recommendation independently, then share them, with the most junior first",
          "Ask the CEO to explain her reasoning in more detail",
          "Schedule a follow-up meeting to confirm the decision",
        ],
        correctIndex: 1,
        explanation: "Silence after a senior person speaks is often deference, not agreement. Collecting independent written views and hearing junior people first counters anchoring and groupthink, bringing out information that would otherwise stay hidden.",
      },
      {
        id: "fq9",
        prompt: "A pre-mortem for a new branch opening produces 30 possible failure reasons. What should happen next?",
        options: [
          "Prioritise the most likely and damaging reasons, then agree a mitigation, early-warning signal and owner for the top few",
          "Address all 30 before opening",
          "Postpone the opening until the risks are resolved",
          "File the list for reference in case problems arise",
        ],
        correctIndex: 0,
        explanation: "A pre-mortem is only useful if it changes the plan. Prioritising and assigning mitigations, signals and owners to the top risks turns the exercise into action. Trying to address all 30 dilutes effort; filing the list wastes it.",
      },
      {
        id: "fq10",
        prompt: "A business imports R5 million of equipment, paid in six months. A 15% rand depreciation (25% chance) would cost R750 000. Forward cover costs R60 000. Expected profit on the project is R900 000. What is the best assessment?",
        options: [
          "Don't hedge: the rand is just as likely to strengthen",
          "Hedge only if the rand has weakened recently",
          "Hedging is reasonable: it costs less than the R187 500 expected loss and protects against losing most of the project's profit",
          "Hedge half, to balance risk and cost",
        ],
        correctIndex: 2,
        explanation: "Expected loss = 25% × R750 000 = R187 500, well above the R60 000 cost, and the downside would wipe out over 80% of the project profit. Both tests favour hedging. Reacting to recent movements is speculation, and an arbitrary 50% hedge isn't a reasoned choice.",
      },
      {
        id: "fq11",
        prompt: "A pilot of a new sales process at three hand-picked branches showed a 15% rise in conversions. The company has 90 branches. What is the best next step?",
        options: [
          "Roll out to all 90 branches immediately",
          "Run a second wave in a representative sample of branches, with pre-agreed triggers for scaling up or stopping",
          "Repeat the pilot in the same three branches",
          "Abandon the idea, as pilots are always biased",
        ],
        correctIndex: 1,
        explanation: "Hand-picked pilots tend to overstate results. A representative second wave corrects for selection bias, and pre-agreed triggers make the scaling decision objective. It keeps the option to scale without betting everything on weak evidence.",
      },
      {
        id: "fq12",
        prompt: "Your board asks for next year's revenue forecast. Your analysis gives a best estimate of R120 million, with a range of R95 to R135 million, driven mainly by a large contract renewal due in March. Which response is best?",
        options: [
          "\"R95 million\", so you can beat the forecast",
          "\"It's too uncertain to say until March.\"",
          "\"R120 million.\"",
          "\"Best estimate R120 million, range R95 to R135 million. The main swing factor is the March renewal; we'll update you then.\"",
        ],
        correctIndex: 3,
        explanation: "Good communication of uncertainty gives a best estimate, a range, the main driver and when it will resolve. It gives the board a usable number while being honest about the risk. Sandbagging distorts decisions; refusing to estimate is unhelpful; a bare number hides the risk.",
      },
    ],
  },
};

export default course;
