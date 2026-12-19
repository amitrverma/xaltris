import ShareLink from '@/components/ShareLink'
import { blogSlugs } from '@/lib/blog-social-image'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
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

type PostData = {
  title?: string
  description?: string
  date?: string
  updated?: string
  author?: string
  layout?: string
}

function formatPostDate(date: string) {
  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return date
  }

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsedDate)
}

function BlogPostHeader({ data, title }: { data: PostData; title: string }) {
  const author = data.author ?? DEFAULT_AUTHOR
  const wasUpdated = Boolean(data.updated && data.updated !== data.date)

  return (
    <header className="blog-essay-header">
      <h1>{title}</h1>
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
            <time dateTime={data.date}>{formatPostDate(data.date)}</time>
          </>
        )}
        {wasUpdated && data.updated && (
          <>
            <span aria-hidden="true"> · </span>
            Updated{' '}
            <time dateTime={data.updated}>{formatPostDate(data.updated)}</time>
          </>
        )}
      </p>
    </header>
  )
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const filePath = path.join(process.cwd(), 'src/content/blog', `${slug}.mdx`)
  const source = fs.readFileSync(filePath, 'utf-8')
  const { data: rawData } = matter(source)
  const data = rawData as PostData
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

function AuthorNote({ url, title }: { url: string; title: string }) {
  return (
    <aside className="mx-auto max-w-3xl border-t border-[var(--brand-gold)] px-6 py-10 font-sans text-base text-foreground">
      <ShareLink url={url} title={title} />
      <p>I’m Amit Verma. I run Xaltris, an AI-native, one-person software engineering team.</p>
      <Link href="/about" className="studio-link mr-6">My story →</Link>
      <Link href="/#engineering-engine" className="studio-link">How I work →</Link>
    </aside>
  )
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const filePath = path.join(process.cwd(), 'src/content/blog', `${slug}.mdx`)
  const source = fs.readFileSync(filePath, 'utf-8')
  const { content, data: rawData } = matter(source)
  const data = rawData as PostData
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

  // The editorial essay treatment is the default for new posts. Older posts
  // can retain the original presentation with `layout: "standard"`.
  if (data.layout !== 'standard') {
    return (
      <>
        <JsonLd data={articleStructuredData} />
        <main className="fermat-post min-h-screen bg-[var(--surface-tint)] text-foreground">
          <article className="blog-essay fermat-article">
            <BlogPostHeader data={data} title={title} />
            <div className="fermat-article-content">
              <MDXRemote source={articleContent} />
            </div>
          </article>
        <AuthorNote url={postUrl} title={title} />
        </main>
      </>
    )
  }

  return (
    <>
      <JsonLd data={articleStructuredData} />
      <main className="min-h-screen bg-[var(--surface-tint)] text-foreground transition-colors duration-300">
        <article className="blog-essay">
          <BlogPostHeader data={data} title={title} />
          <div className="blog-essay-content">
            <MDXRemote source={articleContent} />
          </div>
        </article>
        <AuthorNote url={postUrl} title={title} />
      </main>
    </>
  )
}
