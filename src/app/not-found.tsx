// OWNER: marketing workstream. Friendly 404.
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  const links = [
    { href: "/courses", label: "Browse all courses", body: "Find the right course for you." },
    { href: "/pricing", label: "See pricing", body: "Single courses, All-Access and teams." },
    { href: "/faq", label: "Read the FAQ", body: "Answers to common questions." },
    { href: "/contact", label: "Contact us", body: "We're happy to help." },
  ];
  return (
    <Container className="py-20 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-ink-950 text-brand-300">
          <Compass className="h-8 w-8" aria-hidden />
        </span>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-brand-600">Error 404</p>
        <h1 className="mt-3 text-4xl font-semibold text-ink-950 sm:text-5xl">This page took a wrong turn</h1>
        <p className="mt-4 text-lg text-ink-600">The page you&apos;re looking for doesn&apos;t exist or has moved. Here are some good places to pick up from.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">Go to the home page</ButtonLink>
          <ButtonLink href="/courses" size="lg" variant="secondary">Browse courses</ButtonLink>
        </div>
      </div>
      <ul className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group flex items-center justify-between rounded-2xl border border-ink-100 bg-white p-5 shadow-sm transition hover:shadow-md">
              <span>
                <span className="block font-semibold text-ink-950">{l.label}</span>
                <span className="mt-0.5 block text-sm text-ink-500">{l.body}</span>
              </span>
              <ArrowRight className="h-5 w-5 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
