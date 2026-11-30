// OWNER: marketing workstream. About page: mission, teaching approach, what's different.
import type { Metadata } from "next";
import { Brain, Gauge, Layers, MessageSquareQuote, Puzzle, Repeat, Scale, Smartphone, Target } from "lucide-react";
import { site } from "@/config/site";
import { ButtonLink, Container } from "@/components/ui";
import { PageHero, SectionHeading } from "@/components/marketing/primitives";
import { catalogStats } from "@/components/marketing/catalog-helpers";

export const metadata: Metadata = {
  title: "About us",
  description: `Why ${site.name} exists, how scenario-based practice builds business judgement, and what makes our courses different.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const s = catalogStats();
  return (
    <>
      <PageHero eyebrow={`About ${site.name}`} title="Business acumen shouldn't be a secret handshake.">
        <p>
          In most organisations, an understanding of how the business really works is picked up slowly, by luck and proximity: the right manager, the right meeting, the right mentor. We think that knowledge should be available to every professional who wants to make a bigger impact.
        </p>
      </PageHero>

      {/* MISSION */}
      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <SectionHeading eyebrow="Our mission" title="Help professionals understand the business, so their work counts for more." />
          <div className="space-y-5 text-lg leading-relaxed text-ink-700">
            <p>
              {site.name} teaches the commercial skills that are rarely taught but always assessed: reading the numbers, weighing trade-offs, building a business case, negotiating, influencing and leading with the bigger picture in mind.
            </p>
            <p>
              We built it for the engineer who wants their proposal funded, the HR partner who wants a seat at the strategy table, the new manager who suddenly owns a budget, and the specialist who is ready for more responsibility. And we built it for the founder who has to be the finance department, the salesperson and the boss all at once.
            </p>
            <p>
              Today that means {s.courses} focused courses across {s.tracks} tracks, priced in rand and designed for South African professionals, business owners and teams, though the principles apply anywhere.
            </p>
          </div>
        </Container>
      </section>

      {/* APPROACH */}
      <section className="bg-ink-950 py-20 text-white sm:py-28">
        <Container>
          <SectionHeading eyebrow="Our teaching approach" title="Judgement is built by practising decisions, not by memorising definitions." dark>
            <p>Every course is designed around how adults actually learn and transfer skills to work. Here is the thinking behind it.</p>
          </SectionHeading>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Puzzle, title: "Scenario-based practice", body: "Learners face realistic workplace dilemmas and commit to a choice before seeing the outcome. Making a decision, even a wrong one, and getting specific feedback builds judgement far better than reading about it." },
              { icon: MessageSquareQuote, title: "Feedback on every option", body: "We explain why the best answer works and why the tempting alternatives fall short. Understanding the trade-offs behind each choice is what makes the lesson stick." },
              { icon: Layers, title: "One idea at a time", body: "Lessons are short and focused to respect working memory. Each builds on the last, moving from concrete examples to frameworks you can reuse." },
              { icon: Repeat, title: "Retrieval and spacing", body: "Knowledge checks at the end of every module and a cumulative final assessment ask learners to recall and apply ideas, a well-established way to strengthen long-term retention." },
              { icon: Brain, title: "Reflection to transfer", body: "Reflection prompts ask learners to connect each idea to their own organisation and role, which is where learning turns into changed behaviour." },
              { icon: Target, title: "Outcomes first", body: "Every course starts from what you should be able to do at the end, and every lesson, scenario and question is there to get you there." },
            ].map((p) => (
              <div key={p.title} className="rounded-3xl border border-white/10 bg-white/5 p-7">
                <p.icon className="h-6 w-6 text-brand-300" aria-hidden />
                <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* DIFFERENT */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="What makes us different" title="Built for people who need to use it on Monday" align="center" />
          <div className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2">
            {[
              { icon: Scale, title: "Practical over academic", body: "No jargon for its own sake. We teach the concepts that change how you make decisions and how you're heard, with examples drawn from everyday business situations." },
              { icon: Gauge, title: "Short and focused", body: "Most courses take three to four hours, split into lessons you can finish in a coffee break. Real progress without a week out of the office." },
              { icon: Smartphone, title: "Light and mobile-first", body: "Text-based, interactive lessons that load fast and use little data, so you can learn on your phone as easily as on a laptop." },
              { icon: Target, title: "Honest pricing", body: "Clear rand pricing, no subscriptions that renew without asking, and a money-back guarantee if a course isn't right for you." },
            ].map((d) => (
              <div key={d.title} className="flex gap-5 rounded-3xl border border-ink-100 bg-white p-7 shadow-sm">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><d.icon className="h-6 w-6" aria-hidden /></span>
                <div>
                  <h3 className="text-lg font-semibold text-ink-950">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{d.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-br from-brand-400 to-brand-600 p-8 text-center sm:flex-row sm:p-12 sm:text-left">
            <div>
              <h2 className="text-2xl font-semibold text-ink-950 sm:text-3xl">See the approach for yourself</h2>
              <p className="mt-2 text-ink-900/80">Every course includes a free preview lesson.</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <ButtonLink href="/courses" size="lg" className="bg-ink-950 hover:bg-ink-800">Browse courses</ButtonLink>
              <ButtonLink href="/contact" size="lg" variant="secondary" className="border-transparent">Contact us</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
