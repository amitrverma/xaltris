import Testimonials from "../../components/Testimonials";
import Image from "next/image";
import Link from "next/link";

import JsonLd from "../../components/JsonLd";
import SiteCta from "../../components/SiteCta";
import { AMIT_PERSON_ID, createPageMetadata, ORGANIZATION_ID, SITE_URL } from "../../lib/site-metadata";

const companyProfileHref = "/profile-assets/xaltris-profile.pdf";

export const metadata = createPageMetadata({
  title: "About Amit Verma",
  description: "Why Amit Verma went from Head of Engineering to founding Xaltris, an AI-native, one-person software engineering team.",
  path: "/about",
  label: "About Amit",
  socialTitle: "From Head of Engineering to a team of one.",
});

const personStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": AMIT_PERSON_ID,
  name: "Amit Verma",
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/amit-verma.png`,
  jobTitle: "Software Engineer",
  worksFor: { "@id": ORGANIZATION_ID },
  sameAs: ["https://www.linkedin.com/in/amitrverma/"],
};

export default function About() {
  return (
    <main className="studio-about bg-white text-[#162f2a]">
      <JsonLd data={personStructuredData} />
      <section id="amit-verma" className="studio-hero">
        <div className="studio-wrap grid gap-8 md:grid-cols-[1.5fr_1fr] md:gap-12">
          <div>
            <p className="type-kicker mb-6 text-[#edd687]">Amit Verma · Founder, Xaltris</p>
            <h1 className="font-display font-bold">From Head of Engineering to a team of one.</h1>
            <div className="mt-7 flex flex-wrap gap-6 font-semibold underline underline-offset-8">
              <a href={personStructuredData.sameAs[0]}>LinkedIn ↗</a>
              <a href={companyProfileHref} download>Company profile (PDF) ↓</a>
            </div>
          </div>
          <div className="relative">
            <Image className="mx-auto w-full max-w-[18rem] rounded-t-full md:absolute md:inset-x-0 md:h-full md:w-auto md:max-w-full md:object-cover md:object-top" src="/profile-assets/amit-verma.webp" alt="Amit Verma" width={640} height={800} priority />
          </div>
        </div>
        <dl className="studio-wrap mt-10 grid gap-5 border-t border-white/25 pt-8 md:mt-14 md:grid-cols-3">
          {[
            ['20+ years in the trenches', 'Building systems used by thousands'],
            ['Former Head of Engineering', 'Leading teams and shipping software'],
            ['NIT Warangal · IIM Calcutta', 'Engineering and business education'],
          ].map(([title, detail]) => (
            <div key={title} className="border-l-2 border-[var(--brand-gold)] pl-4">
              <dt className="font-display text-xl font-bold">{title}</dt>
              <dd className="mt-1 text-sm text-white/90">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="studio-section bg-[var(--brand-cream)]">
        <div className="studio-wrap studio-split">
          <div>
            <p className="studio-label">Before Xaltris</p>
            <h2 className="type-section-title">I built software. Then I built teams.</h2>
          </div>
          <div className="type-body-lg">
            <p>At Cordys, iNautix / BNY Mellon and Capita, I worked on systems thousands of people used to route work, check quality and run audits.</p>
            <p className="mt-4">As Head of Engineering, my job was to build teams that looked beyond launch day. If a manager delegated an approval today, could we prove to an auditor six months later who had the authority to sign?</p>
            <Link className="studio-link" href="/portfolio#featured-foundation">See the systems we built →</Link>
          </div>
        </div>
      </section>

      <section className="studio-section">
        <div className="mx-auto max-w-3xl">
          <p className="studio-label">The builder in me</p>
          <h2 className="type-section-title">I wanted the whole problem.</h2>
          <div className="type-body-lg mt-5 space-y-4">
            <p>In interviews, people would ask which technology I specialised in. I always found it easier to describe the last problem I’d solved.</p>
            <p>I’m a generalist. I love sitting down with someone, sketching a solution and building it. My favourite part is watching them try it, spotting what I missed and going back to the code.</p>
            <p>As my teams grew, I missed being the engineer in that conversation.</p>
          </div>
          <Link className="studio-link" href="/blog/full-cycle-engineer">Read my essay on full-cycle engineering →</Link>
        </div>
      </section>

      <section className="studio-section bg-[var(--brand-cream)]">
        <div className="studio-wrap studio-split">
          <div>
            <p className="studio-label">The turning point</p>
            <h2 className="type-section-title">Then AI changed what one engineer could do.</h2>
          </div>
          <div className="type-body-lg space-y-4">
            <p>I could direct AI agents to explore designs, write code and look for flaws. I could lead the work and still be the engineer building the product.</p>
            <p>There was a catch. An agent that misunderstands a business rule can write a perfectly good test for the wrong behaviour.</p>
            <p>That’s where my years in engineering leadership came in. I knew which questions to ask, where a release could go wrong and what evidence I needed before I’d put my name to it.</p>
          </div>
        </div>
      </section>

      <section className="studio-section mb-10 bg-[var(--brand-ink)] text-white md:mb-16">
        <div className="mx-auto max-w-4xl md:text-center">
          <p className="type-kicker mb-4 text-[#edd687]">Founding Xaltris</p>
          <h2 className="type-section-title">The biggest bet of my career.</h2>
          <div className="type-body-lg mx-auto mt-6 max-w-3xl space-y-4">
            <p>I left corporate leadership to build a company around a conviction that one experienced engineer, directing AI agents, could take a product from idea to production and keep it running.</p>
            <p>I turned two decades of engineering practice into the Xaltris Engineering Engine. Its standards guide the agents as they work. Its tools test each change against the rules of your business. I review the results and decide what ships.</p>
          </div>
          <p className="mt-7 text-balance font-display text-2xl font-bold text-[#edd687] md:text-3xl">That’s Xaltris. An AI-native, one-person software engineering team.</p>
          <Link className="mt-6 inline-block font-semibold underline decoration-[var(--brand-gold)] underline-offset-8 hover:text-[#edd687]" href="/#engineering-engine">Explore the Engineering Engine →</Link>
        </div>
      </section>

      <Testimonials audience="colleagues" />
      <SiteCta
        eyebrow="Working with me"
        title="You work with the engineer who builds it."
        copy="When you call six months after launch, you’ll speak to the person who heard the original problem, wrote the software and knows why it works that way."
      />
    </main>
  )
}
