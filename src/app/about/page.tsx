import Image from "next/image";

import JsonLd from "../../components/JsonLd";
import SiteCta from "../../components/SiteCta";
import { AMIT_PERSON_ID, createPageMetadata, ORGANIZATION_ID, SITE_URL } from "../../lib/site-metadata";

const companyProfileHref = "/profile-assets/xaltris-profile.pdf";

export const metadata = createPageMetadata({
  title: "About Amit Verma",
  description: "Meet Amit Verma, the software engineer behind Xaltris Technologies, a one-person boutique software studio.",
  path: "/about",
  label: "About Amit",
  socialTitle: "Amit Verma, software engineer.",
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
    <main className="bg-white text-[#162f2a]">
      <JsonLd data={personStructuredData} />
      <section id="amit-verma" className="studio-hero">
        <div className="studio-wrap grid items-center gap-12 md:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="type-kicker text-[#edd687]">Software engineer</p>
            <h1 className="mt-6 font-display font-bold">I’m Amit Verma.</h1>
            <p className="type-lead mt-7 max-w-2xl">I run Xaltris Technologies, a one-person boutique software studio. When you call to talk through a business problem, you’re speaking to the engineer who will design, build and maintain the software.</p>
            <div className="mt-7 flex flex-wrap gap-6 font-semibold underline underline-offset-8">
              <a href={personStructuredData.sameAs[0]}>LinkedIn ↗</a>
              <a href={companyProfileHref} download>Company profile (PDF) ↓</a>
            </div>
          </div>
          <Image className="mx-auto w-full max-w-sm rounded-t-full" src="/profile-assets/amit-verma.webp" alt="Amit Verma" width={640} height={800} priority />
        </div>
      </section>
      <section className="studio-section">
        <div className="studio-wrap studio-split">
          <h2 className="type-section-title">Why I built Xaltris this way.</h2>
          <div className="type-body-lg space-y-5">
            <p>I like hearing directly from the people who use the software. They know which step takes too long, which exceptions keep coming up and why a shortcut that looks obvious won’t work.</p>
            <p>AI helps me write code, test changes and automate routine work. That gives me time to understand those details and stay involved after launch. I make the engineering decisions and take responsibility for the result.</p>
            <a className="studio-link" href="/how-i-help">How I work →</a>
          </div>
        </div>
      </section>
      <section className="studio-section bg-[#f7f2ea]">
        <div className="studio-wrap studio-split">
          <h2 className="type-section-title">Before Xaltris.</h2>
          <div className="type-body-lg space-y-5">
            <p>I’ve spent over two decades building software and working with the people who use it. At Cordys, iNautix / BNY Mellon and Capita, I worked on systems that people relied on every day, from workflow management to quality and audit tools.</p>
            <p>I studied at NIT Warangal and IIM Calcutta.</p>
            <a className="studio-link" href="/portfolio#featured-foundation">Explore my earlier work →</a>
          </div>
        </div>
      </section>
      <SiteCta />
    </main>
  )
}
