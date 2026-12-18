import { pages } from '@/lib/pages'
import Link from 'next/link'
import PageIntro from '@/components/PageIntro'
import SiteCta from '@/components/SiteCta'
import Testimonials from '@/components/Testimonials'
import { projects, type Project } from '@/lib/products'
import { createPageMetadata } from '@/lib/site-metadata'

const title = 'Software I’ve built for clients.'

export const metadata = createPageMetadata(pages.portfolio)

function projectById(id: string) {
  const project = projects.find(item => item.id === id)
  if (!project) throw new Error(`Missing portfolio project: ${id}`)
  return project
}

const clients = projects.filter(project => project.kind === 'Client engagement')

const stories = [
  {
    project: projectById('catalyser'),
    eyebrow: 'Vibe to Viable',
    question: 'How can a design studio keep track of money across several projects?',
    start: 'Catalyser started as an AI-built prototype. I turned it into a shared financial workspace where a design studio’s owners, project managers and accountants could work from the same records.',
    work: 'I connected budgets, invoices and contractor payments across sites. Project managers can see what’s left to spend, accountants can reconcile payments and owners can review margins after salaries and overheads.',
  },
  {
    project: projectById('panoptic'),
    eyebrow: 'Independent product',
    question: 'Where does your attention go during the working day?',
    start: 'Panoptic is my own product. An hour in your inbox could mean one uninterrupted session or dozens of visits scattered through the day. I wanted to make that difference visible.',
    work: 'I built a Windows app, a browser extension and a dashboard so you can see how often you switched between apps and sites. You decide what to change, which sites to limit and which records stay on your computer.',
  },
] as const

const corporate = projectById('corporate-longitudinal')

function StudyLink({ project }: { project: Project }) {
  return (
    <Link className="studio-link" href={`/case-studies/${project.id}`}>
      Read the case study<span className="sr-only"> for {project.title}</span> <span aria-hidden="true">→</span>
    </Link>
  )
}

function ProductStory({ story }: { story: typeof stories[number] }) {
  const { project, eyebrow, question, start, work } = story
  return (
    <section id={project.id} aria-labelledby={project.id + '-title'}
      className="studio-section md:scroll-mt-20 bg-white first:bg-[var(--brand-cream)]">
      <div className="studio-wrap md:scroll-mt-28" id={project.kind === 'Independent product' ? 'independent-products' : undefined}>
        <p className="studio-label">{eyebrow}</p>
        <div className="studio-split">
          <div>
            <h2 id={project.id + '-title'} className="type-section-title">{project.title}</h2>
            <p className="type-lead mt-4 max-w-sm text-pretty">{question}</p>
          </div>
          <div className="type-body-lg">
            <p>{start}</p>
            <p className="mt-4">{work}</p>
            <StudyLink project={project} />
          </div>
        </div>
      </div>
    </section>
  )
}

function ClientWork() {
  return (
    <section id="startup-ai-work" aria-labelledby="clients-title"
      className="studio-section md:scroll-mt-20 bg-[var(--brand-cream)]">
      <div className="studio-wrap">
        <h2 id="clients-title" className="studio-label">Client engagements</h2>
        <div className="divide-y divide-[var(--brand-sage)] border-t-2 border-[var(--brand-gold)]">
          {clients.map(project => (
            <article key={project.id} id={project.id} className="md:scroll-mt-20 py-7 last:pb-0 md:py-9">
              <p className="type-meta mb-3 text-[var(--primary)]">{project.category}</p>
              <div className="studio-split">
                <div>
                  <h3 id={project.id === 'veltrix' ? 'operational-products' : undefined}
                    className="scroll-mt-12 md:scroll-mt-32 font-display text-3xl font-bold leading-tight">{project.title}</h3>
                  <p className="mt-3 max-w-sm text-pretty font-semibold">{project.context}</p>
                </div>
                <div>
                  <p>{project.summary}</p>
                  <p className="mt-3">{project.outcome}</p>
                  <div className="flex flex-wrap items-baseline gap-x-6">
                    <StudyLink project={project} />
                    {project.websiteHref && (
                      <a href={project.websiteHref} target="_blank" rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                        Visit website<span className="sr-only"> for {project.title}</span> <span aria-hidden="true" className="ml-1">↗</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function PortfolioPage() {
  return (
    <main className="bg-white text-foreground">
      <PageIntro eyebrow="Portfolio">
        <div className="studio-split">
          <h1 className="font-display font-bold text-balance">{title}</h1>
          <div className="border-t border-[var(--brand-sage)] pt-5">
            <p className="type-lead">For Veltrix, I built a marketplace where employers and recruitment agencies can share candidates privately. For SarasAI, I built a tool that helps instructors turn a lesson into a cloud lab.</p>
            <nav aria-label="Project groups" className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 text-sm font-semibold underline sm:text-base decoration-[var(--brand-gold)] underline-offset-4">
              <Link href="#startup-ai-work">Client engagements</Link>
              {stories.map(({ project, eyebrow }) => (
                <Link key={project.id} href={`#${project.id}`}>{eyebrow}</Link>
              ))}
              <Link href="#featured-foundation">Corporate experience</Link>
            </nav>
          </div>
        </div>
      </PageIntro>

      <ClientWork />
      <Testimonials audience="clients" />

      <div>
        {stories.map(story => <ProductStory key={story.project.id} story={story} />)}
      </div>

      <section id="featured-foundation" aria-labelledby="corporate-title"
        className="studio-section md:scroll-mt-20 border-t border-[var(--brand-sage)] bg-white">
        <div className="studio-wrap">
          <p className="studio-label">Corporate experience · Before Xaltris</p>
          <div className="studio-split">
            <div>
              <h2 className="type-section-title" id="corporate-title">Building for thousands of people.</h2>
              <p className="mt-5 font-semibold">Cordys, iNautix / BNY Mellon and Capita</p>
            </div>
            <div id="corporate-systems" className="type-body-lg space-y-4 md:scroll-mt-24">
              <p>Before Xaltris, I built software and led engineering teams responsible for internal platforms used across multiple sites. We replaced spreadsheets with systems that tracked cases as they moved between departments, flagged delays and selected work for quality reviews.</p>
              <p>That experience still shapes how I design software. When a piece of work changes hands, the next person needs to know what’s already happened, what they can change and who’s responsible for the next step.</p>
              <StudyLink project={corporate} />
            </div>
          </div>
        </div>
      </section>

      <SiteCta
        eyebrow="Your project"
        title="Where are you starting from?"
        copy="Tell me about your idea, show me a prototype or walk me through the software your team uses today."
      />
    </main>
  )
}
