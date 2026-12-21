import { pages } from '@/lib/pages'
import FaqSection from '../components/FaqSection'
import EngineeringEngine from '../components/EngineeringEngine'
import DeliveryBenefits from '../components/DeliveryBenefits'
import ContentCard from '../components/ContentCard'
import FirstTimeRightFlow from '../components/FirstTimeRightFlow'
import SiteCta from '../components/SiteCta'
import Link from 'next/link'
import { ArrowDown, ArrowRight, BriefcaseBusiness, CircleCheck, ClipboardCheck, ClipboardList, Database, LayoutGrid, MessagesSquare, MousePointer2, Plug, Plus, Receipt, Server, ShieldCheck, Workflow, Zap } from 'lucide-react'
import { Fragment, type ReactNode } from 'react'
import { home } from '../content/homepage'
import { createPageMetadata } from '../lib/site-metadata'

export const metadata = createPageMetadata(pages.home)

const homeColumns = 'grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14'

function HomeSection({ id, copy, sideContent, belowContent, surface = 'white', children }: {
  id: string
  copy: { eyebrow: string, title: string }
  sideContent?: ReactNode
  belowContent?: ReactNode
  surface?: 'white' | 'tint'
  children?: ReactNode
}) {
  const background = surface === 'tint' ? 'bg-[var(--surface-tint)]' : 'bg-white'

  return (
    <section id={id} aria-labelledby={id + '-title'} className={`${background} px-[6%] py-10 md:scroll-mt-20 md:py-14`}>
      <div className="studio-wrap">
        <p className="studio-label">{copy.eyebrow}</p>
        <div className={sideContent ? homeColumns : undefined}>
          <div>
            <h2 id={id + '-title'} className={`type-section-title max-w-[22ch]${children ? ' mb-6 md:mb-8' : ''}`}>
              {copy.title}
            </h2>
            {children}
          </div>
          {sideContent}
        </div>
        {belowContent && <div className="mt-8 md:mt-10">{belowContent}</div>}
      </div>
    </section>
  )
}

function HomeDisclosure({ id, title, surface = 'section', children }: {
  id: string
  title: string
  surface?: 'section' | 'white'
  children: ReactNode
}) {
  const background = surface === 'white' ? ' bg-white' : ''

  return (
    <details id={id} className={`group scroll-mt-24 border-y border-[var(--surface-divider)] px-4 sm:px-6${background}`}>
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-4">
        <span className="type-card-title">{title}</span>
        <Plus aria-hidden="true" className="size-7 shrink-0 rounded-full border border-[var(--surface-divider)] p-1 text-[var(--primary)] group-open:rotate-45" />
      </summary>
      <div className="pb-6 pt-2 md:pb-8">{children}</div>
    </details>
  )
}

function EngineSection() {
  const { engine } = home

  // Earlier profile downloads use #examples.
  return (
    <div id="examples" className="md:scroll-mt-20">
      <HomeSection
        id="engineering-engine"
        copy={engine}
        surface="tint"
        sideContent={
          <div className="min-w-0">
            <EngineeringEngine />
            <p className="type-card-title mt-4 text-center text-[var(--primary)]">{engine.label}</p>
          </div>
        }
        belowContent={<OriginalIntelligence />}
      >
        <div className="type-body-lg max-w-[60ch] space-y-4 text-pretty">
          {engine.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </HomeSection>
    </div>
  )
}

const perspectiveIcons = {
  Business: BriefcaseBusiness,
  Product: LayoutGrid,
  UX: MousePointer2,
  Architecture: Workflow,
  Data: Database,
  Integration: Plug,
  Security: ShieldCheck,
  Quality: ClipboardCheck,
  Operations: Server,
  Commercial: Receipt,
}

function OriginalIntelligence() {
  const { originalIntelligence: copy } = home
  const { example, takeaway } = copy
  return (
    <HomeDisclosure id="original-intelligence" title={copy.title}>
      <div className={homeColumns}>
        <div className="type-body-lg max-w-[60ch] space-y-4 text-pretty">
          <p>{copy.intro}</p>
          <p>{copy.definition}</p>
        </div>
        <div className="min-w-0 space-y-6">
          <ContentCard>
            <h3 className="type-card-title">{example.title}</h3>
            <div className="mt-3 flex items-start gap-3 rounded-lg border border-[var(--surface-divider)] bg-[var(--surface-tint)] p-3 sm:mt-4 sm:p-4">
              <ClipboardList aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-[var(--primary)]" strokeWidth={1.7} />
              <div>
                <p className="type-small">{example.label}</p>
                <h4 className="mt-1 text-lg font-bold leading-snug">{example.requirement}</h4>
              </div>
            </div>
            <p className="type-body mt-4 sm:mt-5">{example.description}</p>
            <dl className="mt-4 grid gap-x-6 min-[30rem]:grid-cols-2 sm:mt-5">
              {example.perspectives.map(([discipline, question]) => {
                const Icon = perspectiveIcons[discipline]
                return (
                  <div key={discipline} className="border-t border-[var(--surface-divider)] py-2 sm:py-3">
                    <dt className="flex items-center gap-2 font-semibold">
                      <Icon aria-hidden="true" className="size-4 shrink-0 text-[var(--primary)]" strokeWidth={1.7} />
                      {discipline}
                    </dt>
                    <dd className="type-body mt-1">{question}</dd>
                  </div>
                )
              })}
            </dl>
          </ContentCard>
          <div className="max-w-[64ch]">
            <h3 className="type-card-title">{takeaway.title}</h3>
            <p className="type-body mt-2 font-semibold">{takeaway.lead}</p>
            {takeaway.paragraphs.map(paragraph => <p key={paragraph} className="type-body mt-2">{paragraph}</p>)}
          </div>
        </div>
      </div>
    </HomeDisclosure>
  )
}

function FirstTimeRightDisclosure() {
  const { firstTimeRight } = home

  return (
    <HomeDisclosure id="first-time-right" title={firstTimeRight.title} surface="white">
      <div className={homeColumns}>
        <div className="type-body-lg max-w-[60ch] space-y-4 text-pretty">
          {firstTimeRight.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <FirstTimeRightFlow />
      </div>
      <p className="type-body-lg mt-5 max-w-[75ch] text-pretty md:mt-6"><strong>{firstTimeRight.conclusion}</strong></p>
    </HomeDisclosure>
  )
}

const productivityIcons = [Zap, MessagesSquare, CircleCheck]

function WhyXaltris() {
  const { relationship } = home
  const { productivity } = relationship

  return (
    <HomeSection id="why-xaltris" copy={relationship} sideContent={
      <ContentCard>
        <h3 className="type-card-title">{productivity.title}</h3>
        <p className="type-body mt-3 max-w-[64ch] text-pretty">{productivity.intro}</p>
        <div className="@container mt-5">
          <ul role="list" className="grid gap-3 @[25rem]:grid-cols-3">
            {productivity.sources.map(([source, detail], index) => {
              const Icon = productivityIcons[index]

              return (
                <li key={source} className="min-w-0 rounded-lg border border-[var(--surface-divider)] bg-[var(--surface-paper)] p-3.5 @[25rem]:px-2.5 xl:px-3.5">
                  <Icon aria-hidden="true" className="mb-3 size-6 text-[var(--primary)]" strokeWidth={1.7} />
                  <h4 className="font-bold leading-snug">{source}</h4>
                  <p className="mt-2 text-sm leading-relaxed wrap-break-word">{detail}</p>
                </li>
              )
            })}
          </ul>
          <div aria-hidden="true" className="relative grid h-9 justify-items-center text-foreground @[25rem]:h-13">
            <div className="absolute inset-x-[calc((100%_-_1.5rem)/6)] top-0 hidden h-7 rounded-b-xl border-x border-b border-current @[25rem]:block" />
            <span className="h-full border-l border-current" />
            <ArrowDown className="absolute -bottom-0.5 size-5" strokeWidth={1.7} />
          </div>
          <p className="flex items-center justify-center gap-3 rounded-lg bg-[var(--brand-ink)] px-4 py-4 text-center font-semibold leading-relaxed text-white sm:px-5">
            <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-[var(--brand-gold)]" strokeWidth={1.7} />
            <span>{productivity.conclusion}</span>
          </p>
        </div>
      </ContentCard>
    } belowContent={
      <>
        <FirstTimeRightDisclosure />
        <DeliveryBenefits />
      </>
    }>
      <div className="type-body-lg max-w-[60ch] space-y-4 text-pretty">
        {relationship.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </HomeSection>
  )
}

function Experience() {
  const { experience } = home
  return (
    <HomeSection id="experience" copy={experience} surface="tint">
      <div className="type-body-lg max-w-[75ch] space-y-4 text-pretty">
        {experience.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <Link href="/portfolio" className="studio-link">Explore my work<span className="ml-1" aria-hidden="true">↗</span></Link>
    </HomeSection>
  )
}

export default function HomePage() {
  const { newSoftware } = home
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
            <p className="mt-5 text-balance font-display text-[clamp(1.125rem,2.4vw,1.625rem)] leading-snug font-bold text-[var(--brand-gold)] md:mt-6">
              <em>
                {home.hero.tagline.first.text} {home.hero.tagline.first.emphasis},{' '}
                {home.hero.tagline.second.text} {home.hero.tagline.second.emphasis}
              </em>
            </p>
            <div data-contact-intro className="mt-5 flex flex-wrap items-center justify-center gap-5 text-sm md:mt-7 xl:gap-6 xl:text-[0.9375rem]">
              <Link className="primary-cta rounded-md px-4 py-3 font-semibold transition-colors xl:px-6" href="/contact">Let’s talk<span className="hidden md:inline"> about your software</span> →</Link>
              <a className="inline-flex min-h-11 items-center font-semibold text-foreground underline decoration-[var(--brand-gold)] decoration-2 underline-offset-8 hover:decoration-current" href="#engineering-engine">How I work</a>
            </div>
          </div>
        </div>
      </section>

      <HomeSection id="new-software" copy={newSoftware} sideContent={
        <div className="type-body-lg max-w-[60ch] space-y-4 text-pretty">
          {newSoftware.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <Link className="studio-link" href={newSoftware.supportLink.href}>{newSoftware.supportLink.label}</Link>
        </div>
      } />

      <div id="how-i-work" role="group" aria-label={home.engine.eyebrow} className="md:scroll-mt-20">
        <EngineSection />
      </div>
      <WhyXaltris />

      <Experience />
      <HomeSection id="faq" copy={home.faq} sideContent={<FaqSection />} />
      <SiteCta id="lets-talk" compact />
    </main>
  )
}
