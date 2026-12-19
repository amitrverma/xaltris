import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const directory = path.join(process.cwd(), 'src/content/blog')

export type BlogPostData = {
  title?: string
  description?: string
  date?: string
  updated?: string
  author?: string
  layout?: string
}

export function blogSlugs() {
  return readdirSync(directory)
    .filter(file => file.endsWith('.mdx'))
    .map(file => file.slice(0, -4))
}

export function readBlogPost(slug: string) {
  const { content, data } = matter(readFileSync(path.join(directory, slug + '.mdx'), 'utf8'))
  return { slug, content, data: data as BlogPostData }
}

export function listBlogPosts() {
  return blogSlugs().map(readBlogPost).sort((a, b) => {
    const dateA = Date.parse(a.data.date ?? '') || 0
    const dateB = Date.parse(b.data.date ?? '') || 0
    return dateB - dateA || a.slug.localeCompare(b.slug)
  })
}

export function formatBlogDate(date: string, month: 'short' | 'long' = 'short') {
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime())) return date
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month,
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed)
}
