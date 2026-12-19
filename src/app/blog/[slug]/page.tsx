import PageIntro from '@/components/PageIntro'
import ShareLink from '@/components/ShareLink'
import { relatedBlogPosts } from '@/content/related-blog-posts'
import { blogSlugs, formatBlogDate, readBlogPost, type BlogPostData } from '@/lib/blog'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { MDXRemote } from 'next-mdx-remote/rsc'
import Link from 'next/link'
import type { Metadata } from 'next'
import JsonLd from '../../../components/JsonLd'
import {
  AMIT_PERSON_ID,
  cardUrl,
  DEFAULT_AUTHOR,
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
} from '../../../lib/site-metadata'

export const dynamicParams = false

export function generateStaticParams() {
  return blogSlugs().map(slug => ({ slug }))
}

function BlogPostHeader({ data, title }: { data: BlogPostData; title: string }) {
  const author = data.author ?? DEFAULT_AUTHOR
  const wasUpdated = Boolean(data.updated && data.updated !== data.date)

  return (
    <PageIntro variant="article" eyebrow={
      <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" /> All notes
      </Link>
    }>
      <h1 id="essay-title" className="max-w-[25ch] font-display font-bold text-balance">{title}</h1>
      <p className="blog-essay-meta">
        By{' '}
        <Link
          href="/about"
          className="text-[var(--primary)] underline decoration-1 underline-offset-4 transition-colors hover:text-[var(--primary-hover)]"
        >
          {author}
        </Link>
        {data.date && (
          <>
            <span aria-hidden="true"> · </span>
            <time dateTime={data.date}>{formatBlogDate(data.date)}</time>
          </>
        )}
        {wasUpdated && data.updated && (
          <>
            <span aria-hidden="true"> · </span>
            Updated{' '}
            <time dateTime={data.updated}>{formatBlogDate(data.updated)}</time>
          </>
        )}
      </p>
    </PageIntro>
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const { data } = readBlogPost(slug)
  const title = data.title ?? slug
  const description = data.description ?? 'Read this blog post on xaltris.com'
  const author = data.author ?? DEFAULT_AUTHOR
  const postUrl = `${SITE_URL}/blog/${slug}`
  const socialImageUrl = cardUrl('/blog/' + slug)

  return {
    title,
    description,
    alternates: {
      canonical: postUrl,
    },
    authors: [
      {
        name: author,
        url: `${SITE_URL}/about`,
      },
    ],
    openGraph: {
      title,
      description,
      url: postUrl,
      siteName: 'Xaltris',
      publishedTime: data.date,
      modifiedTime: data.updated ?? data.date,
      authors: [`${SITE_URL}/about`],
      images: [
        {
          url: socialImageUrl,
          type: 'image/png',
          width: 1200,
          height: 630,
          alt: `${title} — Xaltris`,
        },
      ],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [
        {
          url: socialImageUrl,
          alt: `${title} — Xaltris`,
        },
      ],
    },
  }
}

function ReadingEnd({ url, title, related }: {
  url: string
  title: string
  related?: { slug: string; data: BlogPostData }
}) {
  return (
    <aside aria-labelledby="keep-reading-title" className="border-t border-[var(--surface-divider)] bg-[var(--surface-tint)] px-6 py-9 sm:py-12">
      <div className="mx-auto max-w-[45rem]">
        <h2 id="keep-reading-title" className="font-display text-2xl font-bold sm:text-3xl">Keep reading</h2>
        {related && (
          <Link href={`/blog/${related.slug}`} aria-labelledby="related-note-title"
            className="group mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 border-y border-[var(--surface-divider)] py-4">
            <div>
              <h3 id="related-note-title" className="type-card-title group-hover:text-[var(--primary)]">{related.data.title ?? related.slug}</h3>
              {related.data.description && <p className="type-body mt-1.5 text-[var(--brand-muted)]">{related.data.description}</p>}
            </div>
            <ArrowRight aria-hidden="true" className="mt-1 size-5 text-[var(--primary)]" />
          </Link>
        )}
        <Link href="/blog" className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--primary)] underline-offset-4 hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" /> All notes
        </Link>

        <div className="mt-4 border-t border-[var(--surface-divider)] pt-5">
          <p className="type-body">I’m Amit Verma. I run Xaltris, an AI-native, one-person software engineering team.</p>
          <div className="mb-2 flex flex-wrap gap-x-6">
            <Link href="/about" className="studio-link">My story →</Link>
            <Link href="/#engineering-engine" className="studio-link">How I work →</Link>
          </div>
          <ShareLink url={url} title={title} />
        </div>
      </div>
    </aside>
  )
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const { content, data } = readBlogPost(slug)
  const title = data.title ?? slug
  const articleContent = content.replace(/^\s*#\s+.*(?:\r?\n|$)+/, '')
  const description = data.description ?? 'Read this blog post on xaltris.com'
  const author = data.author ?? DEFAULT_AUTHOR
  const postUrl = `${SITE_URL}/blog/${slug}`
  const socialImageUrl = cardUrl('/blog/' + slug)
  const modifiedDate = data.updated ?? data.date
  const articleStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${postUrl}#article`,
    headline: title,
    description,
    url: postUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    image: socialImageUrl,
    author: {
      '@type': 'Person',
      '@id': AMIT_PERSON_ID,
      name: author,
      url: `${SITE_URL}/about`,
    },
    publisher: {
      '@id': ORGANIZATION_ID,
    },
    isPartOf: {
      '@id': WEBSITE_ID,
    },
    inLanguage: 'en',
    ...(data.date ? { datePublished: data.date } : {}),
    ...(modifiedDate ? { dateModified: modifiedDate } : {}),
  }

  const isEssay = data.layout !== 'standard'
  const relatedSlug = relatedBlogPosts[slug]
  const related = relatedSlug && relatedSlug !== slug && blogSlugs().includes(relatedSlug)
    ? readBlogPost(relatedSlug)
    : undefined

  return (
    <>
      <JsonLd data={articleStructuredData} />
      <main className={`min-h-screen bg-white text-foreground${isEssay ? ' fermat-post' : ''}`}>
        <article aria-labelledby="essay-title">
          <BlogPostHeader data={data} title={title} />
          <div id="essay-body" className={`${isEssay ? 'fermat-article' : 'blog-essay'} bg-white`}>
            <div className={isEssay ? 'fermat-article-content' : 'blog-essay-content'}>
              <MDXRemote source={articleContent} />
            </div>
          </div>
        </article>
        <ReadingEnd url={postUrl} title={title} related={related} />
      </main>
    </>
  )
}
