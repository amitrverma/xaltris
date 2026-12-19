import { pages } from '@/lib/pages'
import PageIntro from '@/components/PageIntro'
import GoodCodeTitle from "@/components/GoodCodeTitle";
import GoodCodeLabel from "@/components/GoodCodeLabel";
import { createPageMetadata } from "@/lib/site-metadata";

export const metadata = createPageMetadata(pages.for_good);

const causes = [
  { title: "Education", desc: "Help teachers share lessons and see which students need extra support." },
  { title: "Community services", desc: "Help a volunteer coordinator fill open shifts or track requests for help." },
  { title: "The environment", desc: "Give field teams a simple way to record observations and share the results." },
  { title: "Health and wellbeing", desc: "Make local support groups and community programmes easier to find." },
];

export default function ForGoodPage() {
  return (
    <main className="bg-[var(--surface-tint)] text-foreground">
      <PageIntro eyebrow="For Good">
        <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div>
            <h1
              className="font-display font-bold max-w-4xl text-foreground"
            >
              <GoodCodeTitle className="text-foreground" />
            </h1>
            <p className="mt-7 max-w-xl text-xl font-semibold leading-8 text-foreground sm:text-2xl sm:leading-9">
              Pro bono software engineering for community and environmental projects.
            </p>
          </div>

          <div className="border-t border-[var(--surface-divider)] pt-7 text-foreground lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="type-body-lg space-y-5">
              <p>
                I work directly with people who have a practical problem to solve for their community or the environment and cannot afford a software engineer.
              </p>
              <p>
                We choose one task that would make a difference. I build the software, test it with the people who’ll use it and agree with you on how you’ll keep it running.
              </p>
            </div>

            <a
              href="mailto:hello@xaltris.com?subject=Nomination%20for%20The%20Good%20Code%20Project"
              className="mt-8 inline-flex items-center justify-center rounded-md border border-[var(--primary)] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-20px_rgba(165,63,67,0.8)] transition hover:-translate-y-0.5 hover:bg-[var(--primary-hover)]"
            >
              <span className="sm:hidden">Nominate a project</span>
              <span className="hidden sm:inline">
                Nominate for <GoodCodeLabel className="ml-1 inline" />
              </span>
            </a>
          </div>
        </div>
      </PageIntro>

      <section className="border-b border-[var(--surface-divider)] studio-section bg-[var(--surface-tint)]">
        <div className="studio-wrap grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
          <div>
            <p className="type-kicker text-[var(--primary)]">
              Where I can help
            </p>
            <h2
              className="type-section-title mt-4"
            >
              What would make the work easier?
            </h2>
            <div className="type-body mt-6 space-y-5 text-[var(--brand-muted)]">
              <p>
                Start with a task your team does repeatedly. A small change to the way you collect information or coordinate people can leave more time for the work itself.
              </p>
            </div>
          </div>

          <div className="grid gap-4">
            {causes.map((cause) => (
              <article
                key={cause.title}
                className="rounded-lg border border-[var(--surface-divider)] bg-white p-5 shadow-[0_18px_45px_-38px_rgba(22,47,42,0.55)]"
              >
                <p className="type-card-title text-foreground">
                  {cause.title}
                </p>
                <p className="type-body mt-2 text-[var(--brand-muted)]">
                  {cause.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="studio-section bg-white">
        <div className="studio-wrap">
          <p className="type-kicker text-[var(--primary)]">
            Nominate a project
          </p>
          <h2
            className="type-section-title mt-4 max-w-4xl"
          >
            Tell me about the people who would use it.
          </h2>
          <p className="type-lead mt-6 max-w-2xl text-[var(--brand-muted)]">
            Describe how they do the task today, where they get stuck and what a useful first version would let them do. Please leave out private records and personal details.
          </p>
          <a
            href="mailto:hello@xaltris.com?subject=Nomination%20for%20The%20Good%20Code%20Project"
            className="mt-8 inline-flex items-center justify-center rounded-md border border-[var(--primary)] bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_-20px_rgba(165,63,67,0.8)] transition hover:-translate-y-0.5 hover:bg-[var(--primary-hover)]"
          >
            <span className="sm:hidden">Nominate a project</span>
            <span className="hidden sm:inline">
              Nominate for <GoodCodeLabel className="ml-1 inline" />
            </span>
          </a>
        </div>
      </section>
    </main>
  );
}
