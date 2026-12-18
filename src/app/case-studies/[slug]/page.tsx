import ShareLink from '@/components/ShareLink'
import JsonLd from '@/components/JsonLd'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { studies, type Study } from '../../../lib/case-studies'
import { projects } from '../../../lib/products'
import { createPageMetadata, cardUrl, SITE_URL, AMIT_PERSON_ID, DEFAULT_AUTHOR, ORGANIZATION_ID } from '../../../lib/site-metadata'
import StudyOverview from '../../../components/StudyOverview'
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
    title: project.title + ' – ' + project.category + ' case study',
    description: project.summary,
    label: project.kind,
    socialTitle: project.title,
    path: '/case-studies/' + project.id,
  })
}

export default async function CaseStudy(props: Props) {
  const project = await getProject(props)
  const path = '/case-studies/' + project.id
  const url = SITE_URL + path
  const study = studies[project.id]
  const next = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <main className="bg-white text-foreground">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        '@id': url + '#study',
        url,
        name: project.title,
        genre: 'Case study',
        description: project.summary,
        image: cardUrl(path),
        author: { '@type': 'Person', '@id': AMIT_PERSON_ID, name: DEFAULT_AUTHOR },
        publisher: { '@id': ORGANIZATION_ID },
      }} />
      <article>
        <StudyOverview project={project} />
        <section className="px-[6%] py-8">
          <div className="studio-wrap">
            <details className="border-b border-[var(--brand-sage)]">
              <summary className="cursor-pointer py-4 font-semibold text-[var(--primary)]">
                Read the full case study
              </summary>
              <div className="py-6">
                <h2 className="mb-6 font-display text-3xl font-bold">{study.title}</h2>
                <StudyText study={study} />
              </div>
            </details>
            <ShareLink url={url} title={project.title} />
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link href="/portfolio" className="studio-link"><ArrowLeft className="inline size-4" aria-hidden="true" /> All projects</Link>
              <Link className="studio-link" href="/#engineering-engine">How I work</Link>
              {project.kind === 'Vibe to Viable' && (
                <Link className="studio-link" href="/vibe-to-viable">Explore Vibe to Viable</Link>
              )}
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

function StudyText({ study }: { study: Study }) {
  return (
    <>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(14rem,1fr)_2.5fr] lg:gap-20">
        <nav aria-label="Case study sections" className="hidden border-t-2 border-[var(--brand-gold)] pt-5 lg:sticky lg:top-32 lg:grid lg:gap-3">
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
    </>
  )
}
