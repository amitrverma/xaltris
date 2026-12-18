import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  FileSearch,
  Gauge,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { createPageMetadata } from "../../lib/site-metadata";

const hardeningAreas = [
  { title: "Account access", copy: "I check that people can only see and change the information they’re allowed to access.", Icon: ShieldCheck },
  { title: "Data protection", copy: "I check how the app handles mistakes, deletions and backups so you have a way to recover lost data.", Icon: Wrench },
  { title: "Interrupted tasks", copy: "I test what happens if a connection drops or a customer presses Submit twice.", Icon: Gauge },
  { title: "Safer updates", copy: "I add tests for the tasks people rely on so you can spot problems before releasing a change.", Icon: CheckCircle2 },
  { title: "Early warnings", copy: "I set up alerts and logs so you can tell when something breaks and trace the cause.", Icon: Eye },
  { title: "Room to grow", copy: "I look for the parts likely to slow down as more people use the app and explain which ones need attention now.", Icon: FileSearch },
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

export const metadata = createPageMetadata({
  title: "Vibe to Viable",
  description: "Amit Verma reviews, fixes and tests your AI-built application before launch, focusing on access, data protection and reliability.",
  path: "/vibe-to-viable",
  label: "Vibe to Viable",
  socialTitle: "Your AI-built app works. Now make it dependable.",
  socialDescription: "Find and fix problems before customers depend on your app.",
});

export default function VibeToViablePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-studio text-white">
      <section className="relative overflow-hidden bg-studio px-6 py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true"><div className="hero-grid" /></div>
        <div className="relative mx-auto max-w-7xl border-b border-white/18 pb-12 sm:pb-14">
          <div className="max-w-5xl">
            <p className="type-kicker text-[#d9bf69]">Vibe to Viable</p>
            <h1 className="hero-primary-title mt-6 max-w-[13ch] text-white">
              Your AI-built app works.
              <span className="mt-3 block text-[clamp(1.28rem,5.75vw,4.5rem)] leading-[1.02] text-[#d9bf69] min-[380px]:text-[clamp(1.45rem,6.4vw,4.5rem)] sm:text-[0.68em]">Now make it dependable.</span>
            </h1>
            <p className="type-lead mt-8 max-w-2xl text-white/94">You built the first version with AI. I use the same checks I apply to my own releases to find where your app could fail, fix the biggest risks and test the changes before customers arrive.</p>
            <p className="type-body-lg mt-5 max-w-2xl border-l border-white/30 pl-5 text-white/86">We keep what works. I’ll explain what needs to change now and what can wait.</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-md border border-[#a53f43] bg-[#a53f43] px-7 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8f3438] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
                Tell me about your app<ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </Link>
              <a href="#hardening" className="inline-flex items-center justify-center rounded-md border border-white/28 bg-white/10 px-7 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70">See what I check</a>
            </div>
          </div>
        </div>
      </section>

      <section id="hardening" className="bg-[#f7f2ea] px-6 py-20 text-[#162f2a] sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="type-kicker text-[#a53f43]">What I check</p>
              <h2 className="type-section-title mt-5 max-w-xl text-[#183a34]">What happens outside the demo?</h2>
              <p className="type-body-lg mt-6 max-w-lg text-[#334c45]">A demo shows that a customer can place an order. It may leave you wondering whether they can see another customer’s order or accidentally pay twice.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {hardeningAreas.map(({ title, copy, Icon }) => (
                <article key={title} className="rounded-lg border border-[#d7ddd6] bg-white/70 p-6">
                  <Icon className="h-6 w-6 text-[#cc595a]" strokeWidth={1.9} aria-hidden="true" />
                  <h3 className="type-card-title mt-4 text-[#183a34]">{title}</h3>
                  <p className="type-body mt-3 text-[#334c45]">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-studio px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="type-kicker text-[#d9bf69]">How I work</p>
              <h2 className="type-section-title mt-5 max-w-xl text-white">From a working demo to a tested app.</h2>
              <p className="type-body-lg mt-6 max-w-lg text-white/88">We start with the tasks that matter most to your users. You’ll see each fix in the app and know how to check it yourself.</p>
            </div>
            <ol className="grid gap-5 sm:grid-cols-2">
              {stages.map(({ label, title, copy }) => (
                <li key={label} className="rounded-lg border border-white/16 bg-white/8 p-6">
                  <p className="type-meta text-[#d9bf69]">{label}</p>
                  <h3 className="type-card-title mt-4 text-white">{title}</h3>
                  <p className="type-body mt-3 text-white/86">{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-14 text-[#162f2a] sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="type-kicker text-[#a53f43]">What changes</p>
            <h2 className="type-section-title mt-5 max-w-xl text-balance">Ready for real users and the next release.</h2>
            <p className="type-body-lg mt-5">For Catalyser, I took an AI-built ledger prototype and added individual sign-ins, studio workspaces and private storage for project documents.</p>
            <Link href="/case-studies/catalyser" className="studio-link">Read the Catalyser case study →</Link>
          </div>
          <ul className="rounded-xl border border-[#d7ddd6] bg-[#f7f2ea] px-6 py-2 sm:px-8 sm:py-3">
            {outcomes.map((outcome) => (
              <li key={outcome} className="flex gap-3 border-t border-[#d7ddd6] py-4 first:border-t-0">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#cc595a]" aria-hidden="true" />
                <span className="type-body-lg text-[#334c45]">{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-studio px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <div>
              <p className="type-kicker text-[#d9bf69]">When to use Vibe to Viable</p>
              <h2 className="type-section-title mt-5 max-w-xl text-white">Is this right for your app?</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <FitList title="Good fit" items={fit} />
              <FitList title="Probably not a fit" items={notFit} muted />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f2ea] px-6 py-20 text-[#162f2a] sm:py-24">
        <div className="mx-auto max-w-7xl rounded-lg bg-studio px-8 py-10 text-white shadow-[0_22px_70px_-32px_rgba(32,53,48,0.85)] sm:px-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="type-kicker text-[#d9bf69]">Vibe to Viable</p>
              <h2 className="type-section-title mt-4 max-w-3xl text-white">What needs to work on launch day?</h2>
              <p className="type-body-lg mt-5 max-w-3xl text-white/88">Tell me what the app does, who will use it and what worries you most about launch.</p>
            </div>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-md border border-[#a53f43] bg-[#a53f43] px-7 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8f3438] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70">
              Tell me about your app<ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function FitList({ title, items, muted = false }: { title: string; items: string[]; muted?: boolean }) {
  return (
    <article className="rounded-lg border border-white/16 bg-white/8 p-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-[#d9bf69]">
          {muted ? <Gauge className="h-6 w-6" strokeWidth={1.9} /> : <ShieldCheck className="h-6 w-6" strokeWidth={1.9} />}
        </span>
        <h3 className="type-card-title text-white">{title}</h3>
      </div>
      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-white">
            <CheckCircle2 className={`mt-1 h-5 w-5 shrink-0 ${muted ? "text-[#f0b3a6]" : "text-[#d9bf69]"}`} strokeWidth={2} aria-hidden="true" />
            <span className="type-body">{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
