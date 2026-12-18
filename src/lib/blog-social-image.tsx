import { readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { DEFAULT_AUTHOR } from './site-metadata'
import { renderSiteSocialImage } from './site-social-image'

export { SITE_SOCIAL_IMAGE_SIZE as BLOG_SOCIAL_IMAGE_SIZE } from './site-social-image'

const directory = path.join(process.cwd(), 'src/content/blog')

export function blogSlugs() {
  return readdirSync(directory).filter(file => file.endsWith('.mdx')).map(file => file.slice(0, -4))
}

export function renderBlogSocialImage(slug: string) {
  if (!blogSlugs().includes(slug)) return new Response(null, { status: 404 })
  const { data } = matter(readFileSync(path.join(directory, slug + '.mdx'), 'utf8'))
  const date = data.date && new Date(data.date).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  })
  return renderSiteSocialImage({
    title: data.title ?? slug,
    label: 'Essay',
    description: date ?? DEFAULT_AUTHOR,
  })
}
