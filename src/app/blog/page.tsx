import { pages } from '@/lib/pages'
import PageIntro from '@/components/PageIntro'
import { formatBlogDate, listBlogPosts } from '@/lib/blog'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import SiteCta from '../../components/SiteCta'
import { createPageMetadata } from '../../lib/site-metadata'

export const metadata = createPageMetadata(pages.blog)

export default function Blog() {
  const [latest, ...archive] = listBlogPosts()

  return (
    <main className="min-h-screen bg-white text-foreground">
      <PageIntro eyebrow="Blog">
        <div className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div>
            <h1 className="font-display font-bold max-w-4xl text-foreground">Amit’s Notes.</h1>
          </div>
          <p className="type-lead max-w-2xl border-t border-[var(--surface-divider)] pt-6 text-foreground">
            I write about building software, the way people work and the detours into science and history that keep me curious.
          </p>
        </div>
      </PageIntro>

      <section className="studio-section bg-white">
        <div className="mx-auto max-w-5xl">
          {latest && (
            <article id="latest-note" className="border-y border-[var(--surface-divider)] bg-[var(--surface-tint)]">
              <Link href={`/blog/${latest.slug}`} aria-labelledby="latest-note-title"
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-2 px-5 py-5 sm:px-9 sm:py-8">
                <div className="col-span-2 mb-1 flex flex-wrap items-start gap-x-4 gap-y-1">
                  <p className="type-kicker text-[var(--primary)]">Latest essay</p>
                  {latest.data.date && (
                    <time dateTime={latest.data.date} className="text-xs leading-[1.35] text-[var(--brand-muted)]">
                      {formatBlogDate(latest.data.date)}
                    </time>
                  )}
                </div>
                <h2 id="latest-note-title" className="font-display text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] font-bold text-balance group-hover:text-[var(--primary)]">
                  {latest.data.title ?? latest.slug}
                </h2>
                <ArrowRight aria-hidden="true" className="mt-1 size-5 text-[var(--primary)]" />
                {latest.data.description && <p className="type-body col-span-2 max-w-2xl text-[var(--brand-muted)]">{latest.data.description}</p>}
              </Link>
            </article>
          )}

          {archive.length > 0 && (
            <div className="mt-9 sm:mt-12">
              <h2 id="earlier-notes-title" className="mb-4 font-display text-2xl font-bold sm:text-3xl">Earlier notes</h2>
              <ul id="note-archive" aria-labelledby="earlier-notes-title" className="divide-y divide-[var(--surface-divider)] border-y border-[var(--surface-divider)]">
                {archive.map(({ slug, data }) => (
                  <li key={slug}>
                    <Link href={`/blog/${slug}`} aria-labelledby={`note-title-${slug}`}
                      className="group grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-1.5 px-1 py-5 transition-colors hover:bg-[var(--surface-paper)] md:grid-cols-[7.5rem_minmax(0,1fr)_auto] md:gap-x-6">
                      {data.date && (
                        <time dateTime={data.date} className="row-start-1 text-sm text-[var(--brand-muted)] md:mt-1.5">
                          {formatBlogDate(data.date)}
                        </time>
                      )}
                      <div className="col-start-1 row-start-2 md:col-start-2 md:row-start-1">
                        <h3 id={`note-title-${slug}`} className="type-card-title text-pretty group-hover:text-[var(--primary)]">{data.title ?? slug}</h3>
                        {data.description && <p className="type-body mt-1.5 max-w-3xl text-[var(--brand-muted)]">{data.description}</p>}
                      </div>
                      <ArrowRight aria-hidden="true" className="col-start-2 row-start-2 mt-1.5 size-4 text-[var(--primary)] md:col-start-3 md:row-start-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <SiteCta eyebrow="Have a product question?" title="What are you working on?" copy="If an essay reminded you of a problem in your product, tell me what happened." />
    </main>
  )
}
