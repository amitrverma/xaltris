import { pages } from '@/lib/pages'
import ContentCard from '@/components/ContentCard'
import SiteCta from '@/components/SiteCta'
import PageIntro from '@/components/PageIntro'
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Gauge,
  ShieldCheck,
} from "lucide-react";
import { createPageMetadata } from "../../lib/site-metadata";

const launchChecks = [
  {
    question: "Can customers use it safely?",
    checks: [
      { title: "Account access", copy: "I check that people can only see and change the information they’re allowed to access." },
      { title: "Data protection", copy: "I check how the app handles mistakes, deletions and backups so you have a way to recover lost data." },
    ],
  },
  {
    question: "Will it hold up when things go wrong?",
    checks: [
      { title: "Interrupted tasks", copy: "I test what happens if a connection drops or a customer presses Submit twice." },
      { title: "Safer updates", copy: "I add tests for the tasks people rely on so you can spot problems before releasing a change." },
    ],
  },
  {
    question: "Can we keep it running as it grows?",
    checks: [
      { title: "Early warnings", copy: "I set up alerts and logs so you can tell when something breaks and trace the cause." },
      { title: "Room to grow", copy: "I look for the parts likely to slow down as more people use the app and explain which ones need attention now." },
    ],
  },
];

const stages = [
  { label: "01", title: "Walk through the app", copy: "You show me what people need to do and where you’re unsure the app will hold up." },
  { label: "02", title: "Agree on priorities", copy: "I explain which problems could affect users or their data. We decide what to fix before launch." },
  { label: "03", title: "Fix and test", copy: "I make the changes, repeat the steps that caused each problem and check that the rest of the workflow still works." },
  { label: "04", title: "Review the result", copy: "I show you what changed, how to verify it and which issues still need watching." },
];

const outcomes = [
  "Access checks protect each user’s account and data.",
  "Logs and alerts help you spot failures, trace the cause and recover safely.",
  "Automated tests flag changes that break a feature people rely on.",
  "You keep the parts that work and replace only what needs to change.",
];

const fit = [
  "You built a working app with tools like Cursor, Claude, Lovable or Replit.",
  "You’re about to invite customers or start a pilot.",
  "You want someone to fix and test the app before more people rely on it.",
];

const notFit = [
  "You need someone to build the first version from an idea.",
  "You only want a report on code quality.",
  "You need a full team to develop and support the product long term.",
];

export const metadata = createPageMetadata(pages.vibe_to_viable);

export default function VibeToViablePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-foreground">
      <PageIntro eyebrow="Vibe to Viable">
        <div className="max-w-5xl">
          <h1 className="font-display font-bold max-w-[13ch] text-foreground">
            Your AI-built app works.
            <span className="mt-3 block text-[clamp(1.28rem,5.75vw,4.5rem)] leading-[1.02] text-[var(--primary)] min-[380px]:text-[clamp(1.45rem,6.4vw,4.5rem)] sm:text-[0.68em]">Now make it dependable.</span>
          </h1>
          <p className="type-lead mt-8 max-w-2xl text-foreground">You built the first version with AI. I use the same checks I apply to my own releases to find where your app could fail, fix the biggest risks and test the changes before customers arrive.</p>
          <p className="type-body-lg mt-5 max-w-2xl border-l border-[var(--surface-divider)] pl-5 text-foreground">We keep what works. I’ll explain what needs to change now and what can wait.</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--primary)] bg-[var(--primary)] px-7 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]">
              Tell me about your app<ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </Link>
            <a href="#hardening" className="inline-flex items-center justify-center rounded-md border border-[var(--surface-divider)] bg-white px-7 py-3.5 text-base font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--surface-divider)] hover:bg-[var(--surface-tint)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]">See what I check</a>
          </div>
        </div>
      </PageIntro>

      <section id="hardening" aria-labelledby="hardening-title" className="bg-[var(--surface-tint)] studio-section">
        <div className="studio-wrap">
          <p className="type-kicker text-[var(--primary)]">What I check</p>
          <h2 id="hardening-title" className="type-section-title mt-5">What happens outside the demo?</h2>
          <p className="type-body-lg mt-6 max-w-[68ch]">A demo shows that a customer can place an order. It may leave you wondering whether they can see another customer’s order or accidentally pay twice.</p>

          <div className="mt-8 lg:mt-12 lg:grid lg:grid-cols-3 lg:gap-y-5">
            {launchChecks.map(({ question, checks }) => (
              <div key={question} className="border-b border-[var(--surface-divider)] py-6 first:pt-0 last:border-b-0 last:pb-0 lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:border-b-0 lg:border-r lg:px-7 lg:py-0 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0">
                <h3 className="type-card-title text-pretty">{question}</h3>
                <dl className="mt-4 max-w-[60ch] space-y-5 lg:mt-0">
                  {checks.map(({ title, copy }) => (
                    <div key={title}>
                      <dt className="text-base font-bold">{title}</dt>
                      <dd className="type-body mt-1">{copy}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white studio-section">
        <div className="studio-wrap">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="type-kicker text-[var(--primary)]">How I work</p>
              <h2 className="type-section-title mt-5 max-w-xl text-foreground">From a working demo to a tested app.</h2>
              <p className="type-body-lg mt-6 max-w-lg text-foreground">We start with the tasks that matter most to your users. You’ll see each fix in the app and know how to check it yourself.</p>
            </div>
            <ol className="grid gap-5 sm:grid-cols-2">
              {stages.map(({ label, title, copy }) => (
                <li key={label} className="rounded-lg border border-[var(--surface-divider)] bg-white p-6">
                  <p className="type-meta text-[var(--primary)]">{label}</p>
                  <h3 className="type-card-title mt-4 text-foreground">{title}</h3>
                  <p className="type-body mt-3 text-foreground">{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface-tint)] studio-section">
        <div className="studio-wrap grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="type-kicker text-[var(--primary)]">What changes</p>
            <h2 className="type-section-title mt-5 max-w-xl text-balance">Ready for real users and the next release.</h2>
            <p className="type-body-lg mt-5">For Catalyser, I took an AI-built ledger prototype and added individual sign-ins, studio workspaces and private storage for project documents.</p>
            <Link href="/portfolio#catalyser" className="studio-link">See the Catalyser example →</Link>
          </div>
          <ul className="rounded-xl border border-[var(--surface-divider)] bg-white px-6 py-2 sm:px-8 sm:py-3">
            {outcomes.map((outcome) => (
              <li key={outcome} className="flex gap-3 border-t border-[var(--surface-divider)] py-4 first:border-t-0">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[var(--brand-coral)]" aria-hidden="true" />
                <span className="type-body-lg text-foreground">{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white studio-section">
        <div className="studio-wrap">
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <div>
              <p className="type-kicker text-[var(--primary)]">When to use Vibe to Viable</p>
              <h2 className="type-section-title mt-5 max-w-xl text-foreground">Is this right for your app?</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <FitList title="Good fit" items={fit} />
              <FitList title="Probably not a fit" items={notFit} muted />
            </div>
          </div>
        </div>
      </section>

      <SiteCta
        eyebrow="Vibe to Viable"
        title="What needs to work on launch day?"
        copy="Tell me what the app does, who will use it and what worries you most about launch."
        action="Tell me about your app"
      />
    </main>
  );
}

function FitList({ title, items, muted = false }: { title: string; items: string[]; muted?: boolean }) {
  return (
    <ContentCard>
      <div className="flex items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--primary)]">
          {muted ? <Gauge className="h-6 w-6" strokeWidth={1.9} /> : <ShieldCheck className="h-6 w-6" strokeWidth={1.9} />}
        </span>
        <h3 className="type-card-title text-foreground">{title}</h3>
      </div>
      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-foreground">
            <CheckCircle2 className={`mt-1 h-5 w-5 shrink-0 ${muted ? "text-[var(--brand-muted)]" : "text-[var(--primary)]"}`} strokeWidth={2} aria-hidden="true" />
            <span className="type-body">{item}</span>
          </li>
        ))}
      </ul>
    </ContentCard>
  );
}
