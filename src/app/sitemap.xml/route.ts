import { SITE_URL } from '../../lib/site-metadata'
import { pages } from '../../lib/pages'
import { readFileSync, readdirSync } from 'fs'
import path from 'path'
import matter from 'gray-matter'

export const dynamic = 'force-static'

export function GET() {
  const routes = [pages.home, pages.portfolio, pages.about, pages.blog, pages.ai_oi, pages.contact, pages.fractional_cto, pages.vibe_to_viable, pages.for_good]
  const directory = path.join(process.cwd(), 'src/content/blog')
  const essays = readdirSync(directory).filter(file => file.endsWith('.mdx')).map(file => {
    const { data } = matter(readFileSync(path.join(directory, file), 'utf-8'))
    const lastModified = data.updated ?? data.date
    return `  <url><loc>${SITE_URL}/blog/${file.slice(0, -4)}</loc>${lastModified ? `<lastmod>${lastModified}</lastmod>` : ''}</url>`
  })
  const entries = [
    ...routes.map(({ path }) => `  <url><loc>${SITE_URL}${path}</loc></url>`),
    ...essays,
  ].join('\n')
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>`

  return new Response(sitemap, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
