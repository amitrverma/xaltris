import { pages } from '@/lib/pages'
import PageIntro from '@/components/PageIntro'
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Network,
} from "lucide-react";
import Link from "next/link";

import SiteCta from "../../components/SiteCta";
import { createPageMetadata } from "../../lib/site-metadata";

const changes = [
  "You know who makes each technical decision.",
  "Your team can explain what will ship next and why.",
  "Engineers can resolve more issues without waiting for you.",
  "You hear about risks while there’s still time to act.",
];

const responsibilityAreas = [
  {
    label: "Direction",
    title: "Decide what to build first.",
    copy: "I help you weigh a new feature against the cost of fixing a system that keeps slowing the team down.",
  },
  {
    label: "Delivery",
    title: "Build alongside your team.",
    copy: "I take on implementation work with your developers, review changes and test the critical paths with them before release.",
  },
  {
    label: "Team",
    title: "Help engineers take the lead.",
    copy: "I mentor engineers through design and code reviews and help you decide which skills to hire for next.",
  },
  {
    label: "Reliability",
    title: "Prevent repeat incidents.",
    copy: "After an outage, I help the team find the cause, test the fix and set up an earlier warning.",
  },
];

const connection = [
  ["01", "Understand the delay", "Where do changes get stuck?"],
  ["02", "Find the cause", "Is the team waiting on reviews, tests or decisions?"],
  ["03", "Try a change", "Could another engineer review and approve routine changes?"],
  ["04", "Check the result", "Did the next release go out sooner without more defects?"],
];

const fit = [
  "Important decisions keep landing on your desk.",
  "Adding engineers hasn’t made delivery more predictable.",
  "The same problems keep disrupting customers.",
  "You need help deciding who to hire next.",
];

export const metadata = createPageMetadata(pages.fractional_cto);

export default function FractionalCtoPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[var(--surface-tint)] text-foreground">
      <PageIntro eyebrow="Fractional CTO">
        <div className="grid gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20">
          <div>
            <h1 className="font-display font-bold max-w-5xl text-foreground">
              Build and scale
              <span className="block text-[var(--primary)]">your engineering team.</span>
            </h1>
          </div>

          <div className="border-t border-[var(--surface-divider)] pt-6 lg:mb-2">
            <p className="type-lead max-w-2xl text-foreground">
              I join your team part-time as a hands-on CTO. I write code alongside your developers, review designs and help resolve the technical decisions holding up a release. As a former Head of Engineering, I also help your engineers take on more responsibility.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--primary)] bg-[var(--primary)] px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[var(--primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              >
                Tell me about your team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#responsibility"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--surface-divider)] bg-white px-7 py-3.5 font-semibold text-foreground transition hover:-translate-y-0.5 hover:bg-[var(--surface-tint)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
              >
                See what I take on
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </PageIntro>

      <section className="bg-[var(--surface-tint)] studio-section">
        <div className="studio-wrap grid gap-10 lg:grid-cols-[0.62fr_1.38fr] lg:gap-16">
          <div>
            <p className="type-kicker text-[var(--primary)]">What changes</p>
            <h2 className="type-section-title mt-5 max-w-lg text-foreground">
              What you can expect.
            </h2>
          </div>
          <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {changes.map((change) => (
              <li key={change} className="flex gap-3 border-t border-[var(--surface-divider)] pt-5 text-foreground">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                <span className="type-body-lg font-semibold">{change}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white studio-section">
        <div className="studio-wrap">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="type-kicker text-[var(--primary)]">An example</p>
              <h2 className="type-section-title mt-5 max-w-xl">
                Why are releases taking longer?
              </h2>
            </div>
            <p className="type-body-lg max-w-2xl text-foreground lg:justify-self-end">
              Before you hire another engineer, I’d look at what happened to the last few changes. A long wait for one person’s approval can hold up an entire team.
            </p>
          </div>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-xl bg-[var(--surface-divider)] p-px sm:grid-cols-2 lg:grid-cols-4">
            {connection.map(([number, title, copy]) => (
              <li key={number} className="bg-[var(--surface-tint)] p-6 lg:p-7">
                <p className="type-meta text-[var(--primary)]">{number}</p>
                <h3 className="mt-4 text-base font-bold leading-6 text-foreground">{title}</h3>
                <p className="type-small mt-2 text-[var(--brand-muted)]">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="responsibility" aria-labelledby="responsibility-title" className="bg-[var(--surface-tint)] studio-section">
        <div className="studio-wrap">
          <div className="max-w-3xl">
            <p className="type-kicker text-[var(--primary)]">What I take responsibility for</p>
            <h2 id="responsibility-title" className="type-section-title mt-5">
              How I help your team.
            </h2>
          </div>

          <ul role="list" className="mt-8 divide-y divide-[var(--surface-divider)] border-y border-[var(--surface-divider)] sm:mt-10">
            {responsibilityAreas.map(({ label, title, copy }) => (
              <li key={label} className="grid items-start gap-2 py-5 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-8 md:py-6">
                <p className="type-meta text-[var(--primary)] md:pt-1">{label}</p>
                <div>
                  <h3 className="type-card-title">{title}</h3>
                  <p className="type-body-lg mt-2 max-w-[64ch]">{copy}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white studio-section">
        <div className="studio-wrap grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="type-kicker text-[var(--primary)]">When this is useful</p>
            <h2 className="type-section-title mt-5 max-w-xl text-foreground">
              Does this sound familiar?
            </h2>
            <p className="type-body-lg mt-6 max-w-lg text-foreground">
              If your team needs ongoing technical direction and you’re not ready for a full-time chief technology officer, I can work alongside your engineers on a part-time basis.
            </p>
            <Link href="/portfolio#featured-foundation" className="mt-6 inline-flex items-center gap-2 font-semibold text-foreground underline decoration-[var(--brand-gold)] underline-offset-4 hover:decoration-current">
              Read about my earlier work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-xl border border-[var(--surface-divider)] bg-[var(--surface-tint)] p-7 sm:p-8">
            <Network className="h-8 w-8 text-[var(--primary)]" strokeWidth={1.8} aria-hidden="true" />
            <ul className="mt-6 space-y-5">
              {fit.map((item) => (
                <li key={item} className="flex gap-3 border-t border-[var(--surface-divider)] pt-5 first:border-t-0 first:pt-0">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  <span className="type-body-lg text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <SiteCta
        eyebrow="Start a conversation"
        title="Where is your team getting stuck?"
        copy="Tell me who’s on the team and which decision or delivery problem you need help with."
        action="Discuss Fractional CTO support"
      />
    </main>
  );
}
