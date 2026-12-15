import {
  Building2,
  Download,
} from "lucide-react";
import Link from "next/link";
import PortfolioCarousel from "../../components/PortfolioCarousel";
import SiteCta from "../../components/SiteCta";
import { createPageMetadata } from "../../lib/site-metadata";

export const metadata = createPageMetadata({
  title: "Work",
  description:
    "Case studies, products, and enterprise platforms built by Amit Verma and Xaltris Technologies.",
  path: "/portfolio",
  label: "Selected Work",
  socialTitle: "Software I’ve built.",
  socialDescription:
    "Explore business applications, learning platforms and software I continue to maintain.",
});

const caseStudies = [
  {
    category: "Recruitment",
    title: "Veltrix Global Connect",
    context: "Hiring across employers and agencies",
    summary:
      "Employers and agencies used email and spreadsheets to manage hiring. I built a marketplace where verified partners can agree on a role, share candidates privately and track payments.",
    outcome:
      "Each partner can see what’s waiting for them and check the history of a hiring decision.",
    tags: ["Next.js and FastAPI", "PostgreSQL", "B2B marketplace"],
    pdfHref: "/case-studies/veltrix-case-study.pdf",
    websiteHref: "https://www.veltrixconnect.com/",
  },
  {
    category: "Cloud training",
    title: "SarasAI Cloud Labs",
    context: "Hands-on labs for cloud courses",
    summary:
      "Instructors used to set up each exercise by hand. I built a tool that turns a lesson objective into instructions, a marking guide and a plan for the cloud resources students need.",
    outcome:
      "An instructor reviews the lab before it runs. The system uses approved services, records what it creates and cleans up afterwards.",
    tags: ["React, Vite, and Tailwind", "FastAPI", "Gemini", "ChromaDB", "PostgreSQL"],
    pdfHref: "/case-studies/sarasai-case-study.pdf",
    websiteHref: "https://cloud-lab-frontend-240554129702.us-central1.run.app/",
  },
  {
    category: "Career development",
    title: "Better Corporate Life",
    context: "Coaching between sessions",
    summary:
      "I built and continue to maintain a platform that brings courses, guided exercises and coaching together. Its AI assistant uses course material and each learner’s progress to guide reflection.",
    outcome:
      "Learners can pick up where they left off and see how their goals and challenges change over time.",
    tags: ["React and FastAPI", "PostgreSQL and pgvector", "OpenAI", "RAG"],
    pdfHref: "/case-studies/stocai-case-study.pdf",
    websiteHref: "https://www.bettercorporatelife.com/",
  },
  {
    category: "Business operations",
    title: "Ferox Tech Services",
    context: "Internal tools and AI proofs of concept",
    summary:
      "Built Momentum for performance tracking and Flow for task management. Two proofs of concept explored e-commerce content checks and live assistance for call centre agents.",
    outcome:
      "The work demonstrated how to track tasks and flag quality issues. It did not progress to wider operational use.",
    tags: ["React and .NET", "Azure SQL", "Workflow and AI POCs"],
    pdfHref: "/case-studies/ferox-case-study.pdf",
    websiteHref: "https://www.ferox-ts.com/",
  },
  {
    category: "Habit tracking",
    title: "Neurocient Labs",
    context: "Finding patterns in daily habits",
    summary:
      "I built a tool for recording small actions, daily check-ins and the things that get in the way of a new habit.",
    outcome:
      "A weekly reflection helps people see what worked, spot recurring obstacles and choose one adjustment to try.",
    tags: ["React and FastAPI", "PostgreSQL", "OpenAI", "Behavioural design"],
    pdfHref: "/case-studies/neurocient-case-study.pdf",
    websiteHref: "https://neurocient.com/",
  },
];

const corporateSystems = [
  "Workflow management systems",
  "Operational intelligence platforms",
  "Quality and audit systems",
  "Performance visibility systems",
  "Enterprise utilities",
  "BPM and SOA platforms",
];

function PdfAction({ href }: { href: string }) {
  return (
    <Link
      href={href}
      download
      className="inline-flex items-center gap-2 rounded-md border border-[#a53f43] bg-[#a53f43] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8f3438]"
    >
      <Download className="h-4 w-4" strokeWidth={1.8} />
      Know more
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
            <h1 className="hero-primary-title mt-6 max-w-4xl text-balance text-white">Software I’ve built.</h1>
          </div>
          <div className="border-t border-white/18 pt-4 md:pt-6 lg:mb-2">
            <p className="type-lead max-w-xl text-white">
              Explore tools for recruiting, cloud training, career coaching and day-to-day business operations.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-6 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
            <section id="startup-ai-work" className="scroll-mt-28">
              <div className="mb-8 hidden gap-6 md:grid lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-16">
                <div>
                  <p className="type-kicker text-[#a53f43]">
                    Xaltris Technologies
                  </p>
                  <h2 className="type-section-title mt-4 text-[#162f2a]">
                    Selected projects.
                  </h2>
                </div>
                <p className="type-body-lg max-w-2xl text-[#53675f] lg:justify-self-end">
                  Each project starts with a task someone needed to do. Explore how the software helps and what went into building it.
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
                      Enterprise experience
                    </p>
                    <h2
                      className="type-section-title mt-4 max-w-3xl text-[#162f2a]"
                    >
                      Two decades building operational systems at scale.
                    </h2>
                    <p className="type-body mt-4 font-semibold text-[#53675f]">
                      Cordys, iNautix / BNY Mellon, Capita
                    </p>
                  </div>
                  <PdfAction href="/case-studies/corporate-longitudinal-case-study.pdf" />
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
