import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Compass,
  Gauge,
  Network,
  ShieldCheck,
  UsersRound,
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
    number: "01",
    label: "Direction",
    title: "Decide what to build first.",
    copy: "I help you weigh a new feature against the cost of fixing a system that keeps slowing the team down.",
    Icon: Compass,
  },
  {
    number: "02",
    label: "Delivery",
    title: "Make a realistic release plan.",
    copy: "I work with your engineers to break down the work and identify what could delay a release.",
    Icon: Gauge,
  },
  {
    number: "03",
    label: "Team",
    title: "Help engineers take the lead.",
    copy: "I mentor engineers through design and code reviews and help you decide which skills to hire for next.",
    Icon: UsersRound,
  },
  {
    number: "04",
    label: "Reliability",
    title: "Prevent repeat incidents.",
    copy: "After an outage, I help the team find the cause, test the fix and set up an earlier warning.",
    Icon: ShieldCheck,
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

export const metadata = createPageMetadata({
  title: "Fractional CTO for Growing Engineering Teams",
  description:
    "Build and scale your engineering team with support on architecture, delivery practices, mentoring and production reliability.",
  path: "/fractional-cto",
  label: "Fractional CTO",
  socialTitle: "Build and scale your engineering team.",
  socialDescription:
    "Get part-time technical leadership for hiring, software design and more reliable releases.",
});

export default function FractionalCtoPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f7f2ea] text-[#162f2a]">
      <section className="relative overflow-hidden bg-studio px-6 py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="hero-grid" />
          <div className="absolute -right-20 top-8 h-72 w-72 rounded-full bg-[#d9bf69]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:items-end lg:gap-20">
          <div>
            <p className="type-kicker text-[#d9bf69]">
              Fractional CTO
            </p>
            <h1 className="hero-primary-title mt-6 max-w-5xl text-white">
              Build and scale
              <span className="block text-[#d9bf69]">your engineering team.</span>
            </h1>
          </div>

          <div className="border-t border-white/20 pt-6 lg:mb-2">
            <p className="type-lead max-w-2xl text-white/94">
              Already have engineers? As your part-time CTO, I bring the judgement I developed as Head of Engineering to your team. Your engineers build the software. I help them make decisions, plan releases and take on more responsibility.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#a53f43] bg-[#a53f43] px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#8f3438] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                Tell me about your team
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#responsibility"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/10 px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                See what I take on
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-studio px-6 py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.62fr_1.38fr] lg:items-center lg:gap-16">
          <div>
            <p className="type-kicker text-[#d9bf69]">What changes</p>
            <h2 className="type-section-title mt-5 max-w-lg text-white">
              What you can expect.
            </h2>
          </div>
          <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {changes.map((change) => (
              <li key={change} className="flex gap-3 border-t border-white/18 pt-5 text-white">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#d9bf69]" aria-hidden="true" />
                <span className="type-body-lg font-semibold">{change}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-16">
            <div>
              <p className="type-kicker text-[#a53f43]">An example</p>
              <h2 className="type-section-title mt-5 max-w-xl">
                Why are releases taking longer?
              </h2>
            </div>
            <p className="type-body-lg max-w-2xl text-[#334c45] lg:justify-self-end">
              Before you hire another engineer, I’d look at what happened to the last few changes. A long wait for one person’s approval can hold up an entire team.
            </p>
          </div>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-xl bg-[#d7ddd6] p-px sm:grid-cols-2 lg:grid-cols-4">
            {connection.map(([number, title, copy]) => (
              <li key={number} className="bg-[#f7f2ea] p-6 lg:p-7">
                <p className="type-meta text-[#a53f43]">{number}</p>
                <h3 className="mt-4 text-base font-bold leading-6 text-[#162f2a]">{title}</h3>
                <p className="type-small mt-2 text-[#53675f]">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="responsibility" className="bg-[#f7f2ea] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="type-kicker text-[#a53f43]">What I take responsibility for</p>
            <h2 className="type-section-title mt-5">
              How I help your team.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {responsibilityAreas.map(({ number, label, title, copy, Icon }) => (
              <article key={label} className="rounded-xl border border-[#d7ddd6] bg-white p-7 shadow-[0_20px_55px_-44px_rgba(22,47,42,0.6)] sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="type-meta text-[#a53f43]">{number} · {label}</p>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f7f2ea] text-[#315348]">
                    <Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                </div>
                <h3 className="type-subsection-title mt-5 max-w-lg">{title}</h3>
                <p className="type-body-lg mt-4 text-[#334c45]">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-studio px-6 py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="type-kicker text-[#d9bf69]">When this is useful</p>
            <h2 className="type-section-title mt-5 max-w-xl text-white">
              Does this sound familiar?
            </h2>
            <p className="type-body-lg mt-6 max-w-lg text-white/88">
              If your team needs ongoing technical direction and you’re not ready for a full-time chief technology officer, I can work alongside your engineers on a part-time basis.
            </p>
            <Link href="/case-studies/corporate-longitudinal" className="mt-6 inline-flex items-center gap-2 font-semibold text-white underline decoration-white/35 underline-offset-4 hover:decoration-white">
              Read about my earlier work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-xl border border-white/18 bg-studio p-7 sm:p-8">
            <Network className="h-8 w-8 text-[#d9bf69]" strokeWidth={1.8} aria-hidden="true" />
            <ul className="mt-6 space-y-5">
              {fit.map((item) => (
                <li key={item} className="flex gap-3 border-t border-white/14 pt-5 first:border-t-0 first:pt-0">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#d9bf69]" aria-hidden="true" />
                  <span className="type-body-lg text-white/92">{item}</span>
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
