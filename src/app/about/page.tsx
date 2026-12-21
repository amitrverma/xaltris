import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import PageIntro from '@/components/PageIntro'
import SiteCta from '@/components/SiteCta'
import { pages } from '@/lib/pages'
import { AMIT_PERSON_ID, createPageMetadata, ORGANIZATION_ID, SITE_URL } from '@/lib/site-metadata'

const credentials = [
  ['24 years', 'Building software and leading teams'],
  ['Former Head of Engineering', 'Enterprise product engineering'],
  ['NIT Warangal · IIM Calcutta', 'Engineering and business education'],
]

const chapters = [
  {
    label: 'The corporate years',
    title: ['Learning to see the bigger picture.'],
    paragraphs: [
      'My corporate journey took me from business process management at Cordys and iNautix / BNY Mellon to enterprise product engineering at Capita.',
      'As my responsibilities grew, so did my understanding of what it takes to build successful software. It was as much about understanding business operations, commercial priorities and people as it was about technology.',
    ],
    link: { href: '/portfolio#featured-foundation', label: 'See the systems we built' },
  },
  {
    label: 'Back to the craft',
    title: ['I missed building software.'],
    paragraphs: [
      'Leading engineering teams was rewarding, but as the teams grew, I found myself spending less time building software.',
      'What I missed was the journey from understanding a business problem to creating something that solves it. The conversations, the experimentation, the engineering and the satisfaction of seeing people use what we had built.',
    ],
  },
  {
    label: 'The turning point',
    title: ['AI changed what one person could do.'],
    paragraphs: [
      'AI presented an interesting opportunity. Could I bring together everything I had learnt over the years and independently undertake work that would traditionally require an entire engineering team?',
      'Xaltris is the result of exploring that question. It has allowed me to bring my experience as an engineer, a business professional and an engineering leader directly into the software I build today.',
    ],
    link: { href: '/#engineering-engine', label: 'Explore the Xaltris Engineering Engine' },
  },
]

const support = [
  {
    page: { path: '/#new-software', label: 'Software development' },
    question: 'Need software designed, built and deployed?',
    copy: 'For software I build, we can also agree on ongoing support or a documented handover to your team.',
  },
  {
    page: pages.fractional_cto,
    question: 'Already have an engineering team?',
    copy: 'I work alongside your developers part-time. I write code and help resolve the technical decisions holding up delivery.',
  },
  {
    page: pages.vibe_to_viable,
    question: 'Have an AI-built prototype that needs to become production software?',
    copy: 'I check where the app could fail outside the demo, fix the biggest risks and test the changes before people rely on it.',
  },
]

export const metadata = createPageMetadata(pages.about)

const personStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': AMIT_PERSON_ID,
  name: 'Amit Verma',
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/amit-verma.png`,
  jobTitle: 'Software Engineer',
  worksFor: { '@id': ORGANIZATION_ID },
  sameAs: ['https://www.linkedin.com/in/amitrverma/'],
}

export default function About() {
  return (
    <main className="studio-about bg-white text-foreground">
      <JsonLd data={personStructuredData} />
      <PageIntro id="amit-verma" eyebrow="Amit Verma · Founder, Xaltris">
        <div className="grid items-center gap-6 md:grid-cols-[1.6fr_0.8fr] md:gap-10 lg:gap-16">
          <div>
            <h1 className="font-display font-bold">
              I&apos;ve built software. <span className="block">I&apos;ve built teams.</span>
            </h1>
            <div className="type-lead mt-5 max-w-[55ch] space-y-4">
              <p>Along the way, I learnt as much about businesses and people as I did about technology.</p>
              <p>Xaltris is my way of bringing that experience together and getting back to what I enjoy most — building things.</p>
            </div>
            <a className="studio-link" href="#story">
              The story behind Xaltris <ArrowDown className="ml-1 inline-block size-4" aria-hidden="true" />
            </a>
          </div>
          <figure className="order-first w-36 md:order-last md:mx-auto md:w-full md:max-w-[15.5rem]">
            <Image className="h-auto w-full rounded-t-full rounded-b-sm" src="/profile-assets/amit-verma.webp"
              alt="Portrait of Amit Verma" width={640} height={800} sizes="(min-width: 768px) 248px, 144px" priority />
            <figcaption className="type-small mt-2 hidden text-center text-[var(--brand-muted)] md:block">Amit Verma</figcaption>
          </figure>
        </div>

        <dl className="mt-9 grid gap-4 border-t border-[var(--surface-divider)] pt-6 md:grid-cols-3 md:gap-6 lg:mt-12">
          {credentials.map(([title, detail]) => (
            <div key={title} className="border-l-2 border-[var(--brand-gold)] pl-4">
              <dt className="font-display text-xl font-bold">{title}</dt>
              <dd className="type-small mt-1 text-[var(--brand-muted)]">{detail}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 text-sm font-semibold underline underline-offset-4">
          <a href={personStructuredData.sameAs[0]}>LinkedIn <ArrowUpRight className="inline-block size-3.5" aria-hidden="true" /></a>
        </div>
      </PageIntro>

      <section id="story" aria-labelledby="story-title" className="studio-section scroll-mt-20 bg-white">
        <div className="studio-wrap">
          <h2 className="type-section-title" id="story-title">Why I built Xaltris.</h2>
          <ol role="list" className="mt-8 space-y-6 lg:mt-10">
            {chapters.map(({ label, title, paragraphs, link }) => (
              <li key={label} className="group relative pl-7 before:absolute before:-bottom-[2.125rem] before:left-[5px] before:top-2.5 before:w-px before:bg-[var(--surface-divider)] last:before:hidden lg:pl-10">
                <span aria-hidden="true" className="absolute left-0 top-1 size-3 rounded-full border border-[var(--brand-green)] bg-[var(--surface-tint)]" />
                <div className="grid gap-3 border-b border-[var(--surface-divider)] pb-6 group-last:border-b-0 group-last:pb-0 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
                  <div>
                    <p className="type-meta mb-2 text-[var(--primary)]">{label}</p>
                    <h3 className="type-subsection-title font-display">
                      {title.map(line => <span key={line} className="block">{line}</span>)}
                    </h3>
                  </div>
                  <div className="type-body max-w-[65ch] space-y-3">
                    {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                    {link && <Link className="studio-link" href={link.href}>{link.label} <ArrowUpRight className="inline-block size-4" aria-hidden="true" /></Link>}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="working" aria-labelledby="support-title" className="studio-section scroll-mt-20 border-t border-[var(--surface-divider)] bg-[var(--surface-tint)]">
        <div className="studio-wrap grid items-start gap-7 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 id="support-title" className="type-section-title">Working with me.</h2>
            <div className="type-body mt-5 max-w-[58ch] space-y-4">
              <p>Xaltris is the business I have built around the work I enjoy doing. When you engage Xaltris, you work directly with me.</p>
              <p>Whether you need software built from the ground up, have an existing application that needs evolving or already have an engineering team, we can work together in a way that suits your business.</p>
            </div>
          </div>
          <div className="border-t border-[var(--surface-divider)]">
            {support.map(({ page, question, copy }) => (
              <details key={page.path} className="group border-b border-[var(--surface-divider)]">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-sm py-4">
                  <span>
                    <span className="block text-lg font-bold">{page.label}</span>
                    <span className="type-small mt-1 block text-[var(--brand-muted)]">{question}</span>
                  </span>
                  <Plus aria-hidden="true" className="size-7 shrink-0 rounded-full border border-[var(--surface-divider)] p-1 text-[var(--primary)] group-open:rotate-45" />
                </summary>
                <div className="type-body max-w-[58ch] pb-5">
                  <p>{copy}</p>
                  <Link href={page.path} className="studio-link">Explore {page.label} <ArrowUpRight className="inline-block size-4" aria-hidden="true" /></Link>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SiteCta compact surface="white" eyebrow="" title="Let’s talk about what you need to build." copy="" />
    </main>
  )
}
