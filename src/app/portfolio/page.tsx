import {
  Building2,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import PortfolioCarousel from "../../components/PortfolioCarousel";
import SiteCta from "../../components/SiteCta";
import { projects } from "../../lib/products";
import { createPageMetadata } from "../../lib/site-metadata";

export const metadata = createPageMetadata({
  title: "Projects",
  description:
    "Case studies, products, and enterprise platforms built by Amit Verma and Xaltris Technologies.",
  path: "/portfolio",
  label: "Selected Work",
  socialTitle: "Products and platforms I’ve built.",
  socialDescription:
    "Explore business applications, learning platforms and software I continue to maintain.",
});

const caseStudies = projects.filter(project => project.kind === "Client engagement");
const featured = projects.filter(project => project.kind === "Independent product" || project.kind === "Vibe to Viable");

const corporateSystems = [
  "Workflow management systems",
  "Operational intelligence platforms",
  "Quality and audit systems",
  "Performance visibility systems",
  "Enterprise utilities",
  "BPM and SOA platforms",
];

function EnterpriseAction({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-md border border-[#a53f43] bg-[#a53f43] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8f3438]"
    >
      <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
      Read the enterprise case study
    </Link>
  );
}

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-[#f7f2ea] text-[#162f2a]">
      <section className="relative overflow-hidden bg-studio px-5 py-8 text-white md:px-6 md:py-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true"><div className="hero-grid" /></div>
        <div className="relative mx-auto grid max-w-7xl gap-4 md:gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-end lg:gap-16">
          <div>
            <p className="type-kicker text-[#d9bf69]">Selected work</p>
            <h1 className="hero-primary-title mt-6 max-w-4xl text-balance text-white">Products and platforms I’ve built.</h1>
          </div>
          <div className="border-t border-white/18 pt-4 md:pt-6 lg:mb-2">
            <p className="type-lead max-w-xl text-white">
              I built Panoptic independently, took Catalyser from prototype to a shared workspace and built products for clients across industries. Earlier in my career, I led teams building enterprise systems used by thousands.
            </p>
            <nav aria-label="Project groups" className="mt-5 flex flex-wrap gap-x-6 gap-y-3 font-semibold underline decoration-[var(--brand-gold)] underline-offset-4">
              <Link href="#panoptic">Panoptic</Link>
              <Link href="#catalyser">Vibe to Viable</Link>
              <Link href="#startup-ai-work">Client engagements</Link>
              <Link href="#featured-foundation">Enterprise systems</Link>
            </nav>
          </div>
        </div>
      </section>

      <section id="independent-products" className="studio-section scroll-mt-24 bg-white">
        <div className="studio-wrap">
          <p className="studio-label">Selected work</p>
          <h2 className="type-section-title">Two ways to start a product.</h2>
          <div className="mt-8 divide-y divide-[var(--brand-sage)] border-t-2 border-[var(--brand-gold)] md:mt-12">
            {featured.map(({ id, kind, category, title, context, summary, outcome, tags }) => (
              <article key={id} id={id} className="studio-split scroll-mt-24 py-8 last:pb-0 md:py-12">
                <div>
                  <p className="type-meta text-[var(--primary)]">{kind} · {category}</p>
                  <h3 className="mt-3 font-display text-3xl font-bold md:text-4xl">{title}</h3>
                  <p className="mt-4 text-balance text-xl font-semibold text-studio">{context}</p>
                </div>
                <div className="space-y-4">
                  <p className="type-body-lg">{summary}</p>
                  <p className="border-l-2 border-[var(--brand-gold)] pl-4 leading-relaxed">{outcome}</p>
                  <ul className="flex flex-wrap gap-2 pt-2">
                    {tags.map(tag => <li key={tag} className="rounded-full bg-[var(--brand-cream)] px-3 py-1 text-sm">{tag}</li>)}
                  </ul>
                  <Link className="studio-link" href={`/case-studies/${id}`}>Read the {title} case study →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
            <section id="startup-ai-work" className="scroll-mt-28">
              <div className="mb-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-16">
                <div>
                  <p className="type-kicker text-[#a53f43]">
                    Xaltris Technologies
                  </p>
                  <h2 className="type-section-title mt-4 text-[#162f2a]">
                    Client engagements.
                  </h2>
                </div>
                <p className="type-body-lg max-w-2xl text-[#53675f] lg:justify-self-end">
                  Each project started with a business question. Explore the decisions behind the software and what people can do with it.
                </p>
              </div>

              <PortfolioCarousel items={caseStudies} />
            </section>
        </div>
      </section>

      <section id="featured-foundation" className="scroll-mt-28 bg-studio px-6 py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl">
              <article className="rounded-lg border border-[#d7ddd6] bg-white p-6 text-[#162f2a] shadow-[0_18px_45px_-36px_rgba(22,47,42,0.55)] sm:p-8">
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="type-kicker text-[#a53f43]">
                      Before Xaltris · Enterprise teams
                    </p>
                    <h2
                      className="type-section-title mt-4 max-w-3xl text-[#162f2a]"
                    >
                      Software that thousands relied on to get through the working day.
                    </h2>
                    <p className="type-body mt-4 font-semibold text-[#53675f]">
                      Cordys, iNautix / BNY Mellon, Capita
                    </p>
                  </div>
                  <EnterpriseAction href="/case-studies/corporate-longitudinal" />
                </div>

                <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.82fr]">
                  <p className="type-lead text-[#334c45]">
                    Earlier in my career, I worked with teams building systems for day-to-day operations, quality checks, audits and performance reporting.
                  </p>
                  <p className="type-body-lg border-l border-[#d7ddd6] pl-5 text-[#53675f]">
                    These systems helped thousands of people move work out of spreadsheets, track progress and see where delays were building up.
                  </p>
                </div>

                <div id="corporate-systems" className="mt-8 grid gap-4 sm:grid-cols-2">
                  {corporateSystems.map((system) => (
                    <div key={system} className="flex items-start gap-3 border-t border-[#d7ddd6] pt-4">
                      <Building2
                        className="mt-1 h-5 w-5 shrink-0 text-[#cc595a]"
                        strokeWidth={1.8}
                      />
                      <p className="type-body font-semibold text-[#162f2a]">
                        {system}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
        </div>
      </section>

      <SiteCta />
    </main>
  );
}
