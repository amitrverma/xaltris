import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { studies } from '../../../lib/case-studies'
import { projects } from '../../../lib/products'
import { createPageMetadata } from '../../../lib/site-metadata'
import SiteCta from '../../../components/SiteCta'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }))
}

async function getProject({ params }: Props) {
  const { slug } = await params
  const project = projects.find(item => item.id === slug)
  if (!project) notFound()
  return project
}

export async function generateMetadata(props: Props) {
  const project = await getProject(props)
  return createPageMetadata({
    title: project.title + ' | Case study',
    description: project.summary,
    label: project.kind,
    socialTitle: project.title,
    path: '/case-studies/' + project.id,
  })
}

export default async function CaseStudy(props: Props) {
  const project = await getProject(props)
  const study = studies[project.id]
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <main className="bg-white text-[var(--brand-ink)]">
      <article>
        <header className="studio-section bg-studio text-white">
          <div className="studio-wrap">
            <Link href="/portfolio" className="mb-8 inline-flex items-center gap-2 font-semibold hover:underline">
              <ArrowLeft size={18} aria-hidden="true" /> All projects
            </Link>
            <p className="type-kicker text-[#edd687]">{project.kind} · {project.category}</p>
            <h1 className="mt-4 max-w-5xl font-display text-[clamp(2rem,4.6vw,4rem)] leading-tight font-extrabold text-balance [overflow-wrap:anywhere]">{study.title}</h1>
          </div>
        </header>
        <section className="studio-section">
          <div className="studio-wrap">
            <div className="grid items-start gap-10 lg:grid-cols-[minmax(14rem,1fr)_2.5fr] lg:gap-20">
              <nav aria-label="Case study sections" className="hidden border-t-2 border-[var(--brand-gold)] pt-5 lg:sticky lg:top-32 lg:grid lg:gap-3">
                <p className="studio-label">{project.title}</p>
                {study.sections.map(({ heading }, index) => (
                  <a key={heading} className="font-semibold hover:underline" href={'#section-' + (index + 1)}>{heading}</a>
                ))}
              </nav>
              <div className="min-w-0 max-w-[72ch] space-y-10 text-lg leading-relaxed [overflow-wrap:anywhere]">
                {study.intro.length > 0 && (
                  <div className="space-y-5">{study.intro.map(line => <p key={line}>{line}</p>)}</div>
                )}
                {study.sections.map(({ heading, blocks }, index) => (
                  <section key={heading} id={'section-' + (index + 1)} className="scroll-mt-32 space-y-5 border-t border-[var(--brand-gold)] pt-6">
                    <h2 className="font-display text-3xl leading-tight font-bold sm:text-4xl">{heading}</h2>
                    {blocks.map((block, i) => {
                      if (typeof block === 'string') return <p key={i}>{block}</p>
                      if (Array.isArray(block)) return (
                        <ul key={i} className="list-disc space-y-2 pl-6 marker:text-[var(--brand-green)]">
                          {block.map(item => <li key={item}>{item}</li>)}
                        </ul>
                      )
                      return <h3 key={i} className="pt-3 text-xl font-bold">{block.subheading}</h3>
                    })}
                  </section>
                ))}
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--brand-sage)]">
              <Link className="studio-link" href={project.kind === 'Vibe to Viable' ? '/vibe-to-viable' : '/how-i-help'}>
                {project.kind === 'Vibe to Viable' ? 'Explore Vibe to Viable' : 'How I work'}
              </Link>
              <Link className="studio-link" href={'/case-studies/' + next.id}>
                Next project · {next.title} <ArrowRight className="inline size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </article>
      <SiteCta />
    </main>
  )
}
