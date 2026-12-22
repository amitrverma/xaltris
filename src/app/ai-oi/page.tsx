import { ArrowDown, BrainCircuit, CodeXml } from 'lucide-react'
import EngineeringEngine from '@/components/EngineeringEngine'
import FirstTimeRightFlow from '@/components/FirstTimeRightFlow'
import PageIntro from '@/components/PageIntro'
import SiteCta from '@/components/SiteCta'
import { pages } from '@/lib/pages'
import { createPageMetadata } from '@/lib/site-metadata'
import { Perspectives } from './Examples'
import styles from './explainer.module.css'

export const metadata = createPageMetadata(pages.ai_oi)

function Heading({ label, title, children, illustration }: {
  label: string
  title: string
  children: React.ReactNode
  illustration?: React.ReactNode
}) {
  return (
    <>
      <p className="studio-label">{label}</p>
      <div className="mb-9 grid items-start gap-6 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <div>
          <h2 className="type-section-title">{title}</h2>
          {illustration && <div className="type-body-lg mt-6 space-y-4">{children}</div>}
        </div>
        {illustration ?? <div className="type-body-lg max-w-[64ch] space-y-4">{children}</div>}
      </div>
    </>
  )
}

export default function AiOi() {
  return (
    <main className={styles.page}>
      <PageIntro id="hero" eyebrow="The Xaltris delivery model">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h1 className="font-display font-bold">Powered by AI.<br />Shaped by OI.</h1>
            <div className="type-body-lg mt-6 max-w-[56ch] space-y-4">
              <p>Building software traditionally brings together a team of people with different skills, perspectives and responsibilities.</p>
              <p>Today, AI gives me the engineering capacity to undertake much of that work independently. What makes this possible is the combination of that capacity with my experience building software, leading engineering teams and running software systems.</p>
              <p>I call this Powered by AI, Shaped by OI.</p>
            </div>
            <a href="#oi" className="studio-link">Explore how it works <ArrowDown className="inline size-4" /></a>
          </div>
          <figure className="text-center">
            <div className="grid grid-cols-2 gap-3">
              {([
                [BrainCircuit, 'OI', 'Original Intelligence', 'Experience, context and judgement'],
                [CodeXml, 'AI', 'Artificial Intelligence', 'Capacity to design, build and test'],
              ] as const).map(([Icon, key, name, detail]) => (
                <div key={key} className={styles.node}>
                  <Icon className="mx-auto mb-2 size-8 text-[var(--primary)]" />
                  <strong className="type-card-title block">{key}</strong>
                  <b className="block">{name}</b>
                  <p className="mt-1 text-sm">{detail}</p>
                </div>
              ))}
            </div>
            <svg aria-hidden="true" viewBox="0 0 400 50" preserveAspectRatio="none" className="h-12 w-full fill-none stroke-[var(--brand-gold)] stroke-2">
              <path d="M98 0V9Q98 24 113 24H287Q302 24 302 9V0M200 24V48m-7-8 7 8 7-8" />
            </svg>
            <figcaption className={styles.node}>
              <strong className="type-card-title block">One-person engineering team</strong>
              From business requirement to running software
            </figcaption>
          </figure>
        </div>
      </PageIntro>
      <section id="oi" className="studio-section bg-white">
        <div className="studio-wrap">
          <Heading label="Original Intelligence" title="Twenty-four years of connecting the dots.">
            <p>Building software involves far more than writing code. It requires an understanding of business, product, user experience, architecture, data, security, quality and operations.</p>
            <p>This is why we traditionally bring together cross-functional engineering teams.</p>
            <p>Over the course of my career, I have worked across these disciplines, both building software myself and leading teams that build it.</p>
            <p>The ability to bring these perspectives together, understand how they influence one another and make informed engineering decisions is <strong>Original Intelligence, or OI.</strong></p>
          </Heading>
          <Perspectives />
          <div className="mt-9 grid gap-5 lg:grid-cols-[2fr_3fr] lg:gap-14">
            <h3 className="type-card-title">Multiple perspectives. One informed solution.</h3>
            <div className="type-body-lg max-w-[64ch] space-y-4">
              <p>The answers to these questions are interconnected. A business decision can influence the software architecture. An architectural decision can affect the customer experience. A payment integration can have commercial and operational implications.</p>
              <p>The real value of Original Intelligence lies in the ability to think across these boundaries and understand the consequences of a decision before making it.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="ftr" className="studio-section bg-[var(--surface-tint)]">
        <div className="studio-wrap">
          <Heading label="First Time Right, by design" title="Shift the thinking left." illustration={<FirstTimeRightFlow />}>
            <p>The real cost of getting software wrong is rarely limited to fixing the code. It can mean revisiting business decisions, redesigning parts of an application, delaying a release or disrupting an existing business operation.</p>
            <p>AI can accelerate software development. It can also accelerate the implementation of an incomplete understanding of a requirement.</p>
            <p>This is where OI makes a difference.</p>
            <p>I bring the relevant engineering perspectives together early, so they shape the decisions, instructions and checks that guide AI throughout development. This approach is known as <strong>Shift Left</strong>.</p>
            <p>The intended outcome is <strong>First Time Right</strong>.</p>
          </Heading>
          <div className="type-body-lg space-y-4 border-t border-[var(--surface-divider)] pt-6">
            <p className="max-w-[80ch]">There will always be iteration as we experiment, test and learn more about your business and how people use the software.</p>
            <p className="max-w-[80ch]">First Time Right means spending more of your time and investment on moving the software forward, while reducing the need to revisit decisions that could have been better informed in the first place.</p>
          </div>
        </div>
      </section>
      <section id="engine" className="studio-section bg-white">
        <div className="studio-wrap">
          <Heading label="The Xaltris Engineering Engine" title="Experience, turned into a system." illustration={<EngineeringEngine />}>
            <p>Bringing these perspectives together is one part of the challenge. Applying them consistently across requirements, projects and thousands of engineering decisions is another.</p>
            <p>I have built the <strong>Xaltris Engineering Engine</strong> to bring Original Intelligence, AI-powered execution and knowledge of your business together.</p>
          </Heading>
          <div className="type-body-lg grid gap-4 border-t border-[var(--surface-divider)] pt-6 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-4">
              <p>My engineering practices are captured in the <strong>Engineering OS</strong>. The reusable tools, test harnesses and evaluations that help apply and verify those practices form the <strong>Engineering Kit</strong>. Your business rules, requirements, constraints and decisions form the <strong>Project Knowledge</strong>.</p>
              <p>AI coding agents draw on these resources to analyse, design, implement, test and refine the software under my direction.</p>
            </div>
            <div className="space-y-4">
              <p>I make the engineering decisions, review the work and determine when it is ready for release.</p>
              <p>The Engine continues to evolve as I learn from tests, reviews, implementation challenges and real-world usage. Lessons specific to your business stay with your project. Broader engineering lessons inform the practices and tools I use in future work.</p>
            </div>
          </div>
        </div>
      </section>
      <SiteCta compact surface="white" eyebrow="" title="Powered by AI. Shaped by OI."
        copy="AI extends what I can build independently. Original Intelligence shapes what I build, how I build it and when it is ready. The Xaltris Engineering Engine brings the two together."
        action="Let’s talk about your software" />
    </main>
  )
}
