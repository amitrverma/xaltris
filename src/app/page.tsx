import { pages } from '@/lib/pages'
import FaqSection from '../components/FaqSection'
import EngineeringEngine from '../components/EngineeringEngine'
import DeliveryBenefits from '../components/DeliveryBenefits'
import Link from 'next/link'
import { Fragment, type ReactNode } from 'react'
import { home } from '../content/homepage'
import { createPageMetadata } from '../lib/site-metadata'

export const metadata = createPageMetadata(pages.home)

function HomeSection({ id, copy, sideContent, surface = 'white', children }: {
  id: string
  copy: { eyebrow: string, title: string }
  sideContent?: ReactNode
  surface?: 'white' | 'tint'
  children?: ReactNode
}) {
  const isRelationship = id === 'why-xaltris'
  const columns = isRelationship
    ? 'min-[56rem]:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] min-[56rem]:gap-10'
    : 'lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14'
  const firstSentenceEnd = isRelationship ? copy.title.indexOf('. ') + 1 : 0
  const background = surface === 'tint' ? 'bg-[var(--surface-tint)]' : 'bg-white'

  return (
    <section id={id} aria-labelledby={id + '-title'} className={`${background} px-[6%] py-10 md:scroll-mt-20 md:py-14`}>
      <div className="studio-wrap">
        <p className="studio-label">{copy.eyebrow}</p>
        <div className={sideContent ? `grid items-start gap-8 ${columns}` : undefined}>
          <div>
            <h2 id={id + '-title'} className={`type-section-title max-w-[22ch]${children ? ' mb-6 md:mb-8' : ''}`}>
              {firstSentenceEnd ? <>
                {copy.title.slice(0, firstSentenceEnd)}{' '}
                <span className="block">{copy.title.slice(firstSentenceEnd + 1)}</span>
              </> : copy.title}
            </h2>
            {children}
          </div>
          {sideContent}
        </div>
      </div>
    </section>
  )
}

function EngineSection() {
  const { engine } = home
  const diagramColumn = (
    <div className="flex min-w-0 flex-col gap-8">
      <div className="grid gap-6 max-md:order-last md:grid-cols-2">
        {engine.intelligences.map(({ initials, name, description }) => (
          <div key={initials} className="border-t border-[var(--surface-divider)] pt-4">
            <h3 className="flex items-baseline gap-3 text-lg leading-snug font-semibold">
              <span className="font-display text-3xl font-extrabold text-[var(--primary)] xl:text-4xl">{initials}</span>
              {name}
            </h3>
            <p className="type-body mt-3 max-w-[52ch] text-pretty">{description}</p>
          </div>
        ))}
      </div>
      <EngineeringEngine />
    </div>
  )

  // Older site links use #how-i-work. Earlier profile downloads use #examples.
  return (
    <div id="how-i-work" className="md:scroll-mt-20">
      <div id="examples" className="md:scroll-mt-20">
        <HomeSection id="engineering-engine" copy={engine} surface="tint" sideContent={diagramColumn}>
          <div className="type-body-lg max-w-[60ch] space-y-4 text-pretty">
            <p>{engine.transition}</p>
            <p>{engine.intro}</p>
            <p>{engine.verification}</p>
          </div>
        </HomeSection>
      </div>
    </div>
  )
}

function Experience() {
  const { experience } = home
  return (
    <HomeSection id="experience" copy={experience}>
      <p className="type-lead max-w-[48ch] text-pretty">
        <strong>{experience.lead}</strong> {experience.description}
      </p>
      <Link href="/portfolio" className="studio-link">Explore my work<span className="ml-1" aria-hidden="true">↗</span></Link>
      <h3 className="type-meta mt-8 border-t border-[var(--surface-divider)] pt-5 uppercase tracking-widest text-[var(--brand-muted)]">
        Selected work
      </h3>
      <ul className="border-[var(--surface-divider)] divide-y divide-[var(--surface-divider)] border-b">
        {experience.projects.map(project => (
          <li key={project.title} className="grid grid-cols-[minmax(0,1fr)_minmax(0,36%)] items-center gap-4 py-3">
            {'href' in project ? (
              <Link href={project.href} className="inline-flex min-h-11 items-center font-bold hover:underline md:text-lg">
                {project.title}
              </Link>
            ) : (
              <div>
                <strong className="md:text-lg">{project.title}</strong>
                <span className="mt-1 block text-sm text-[var(--brand-muted)]">{project.attribution}</span>
              </div>
            )}
            <span className="text-right text-sm text-[var(--brand-muted)] md:text-base">{project.category}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p className="type-body-lg"><strong>Already have developers?</strong> {experience.invitation}</p>
        <Link href="/fractional-cto" className="inline-flex min-h-11 items-center font-bold underline decoration-[var(--brand-gold)] decoration-2 underline-offset-8">
          Explore the fractional CTO role<span aria-hidden="true" className="ml-1">↗</span>
        </Link>
      </div>
    </HomeSection>
  )
}

export default function HomePage() {
  return (
    <main className="studio-home bg-white text-foreground">
      <section className="studio-hero home-hero">
        <div className="studio-wrap lg:pt-9">
          <p className="studio-label">{home.hero.eyebrow}</p>
          <div className="@container mx-auto max-w-3xl text-center">
            <h1 className="mt-4 font-display font-extrabold md:mt-6">
              {home.hero.lines.map((line, index) => (
                <Fragment key={line}>{index > 0 && <> <br /></>}{line}</Fragment>
              ))}
            </h1>
            <p className="mt-5 text-balance text-base font-normal leading-relaxed md:mt-6">
              {home.hero.description}
            </p>
            <div data-contact-intro className="mt-5 flex flex-wrap items-center justify-center gap-5 text-sm md:mt-7 xl:gap-6 xl:text-[0.9375rem]">
              <Link className="primary-cta rounded-md px-4 py-3 font-semibold transition-colors xl:px-6" href="/contact">Let’s talk<span className="hidden md:inline"> about your software</span> →</Link>
              <a className="inline-flex min-h-11 items-center font-semibold text-foreground underline decoration-[var(--brand-gold)] decoration-2 underline-offset-8 hover:decoration-current" href="#engineering-engine">How I work</a>
            </div>
          </div>
        </div>
      </section>

      <HomeSection id="why-xaltris" copy={home.relationship} sideContent={<DeliveryBenefits />}>
        <div className="type-body-lg max-w-[60ch] space-y-4 text-pretty">
          <p>{home.relationship.intro}</p>
          <p>{home.relationship.scope}</p>
          <Link className="studio-link" href="/portfolio#startup-ai-work">See client work →</Link>
        </div>
      </HomeSection>

      <EngineSection />
      <Experience />
      <HomeSection id="faq" copy={home.faq} surface="tint" sideContent={<FaqSection />} />
    </main>
  )
}
