import { pages } from '@/lib/pages'
import { projects } from '@/lib/products'
import { blogSlugs, renderBlogSocialImage } from '@/lib/blog-social-image'
import { cardKey, type PageMetadataOptions } from '@/lib/site-metadata'
import { renderSiteSocialImage } from '@/lib/site-social-image'

export const dynamic = 'force-static'
export const dynamicParams = false

const cards: PageMetadataOptions[] = [
  ...Object.values(pages),
  ...projects.map(project => ({
    path: '/case-studies/' + project.id,
    title: project.title,
    label: project.kind + ' · ' + project.category,
    description: project.summary,
  })),
]

export function generateStaticParams() {
  return [...cards.map(page => page.path), ...blogSlugs().map(slug => '/blog/' + slug)]
    .map(path => ({ file: cardKey(path) + '.png' }))
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const page = cards.find(item => cardKey(item.path) + '.png' === file)
  if (page) return renderSiteSocialImage({
    portrait: page.path === '/',
    title: page.socialTitle ?? page.title,
    description: page.socialDescription ?? page.description,
    label: page.label ?? 'Xaltris',
  })
  if (file.startsWith('blog-') && file.endsWith('.png')) return renderBlogSocialImage(file.slice(5, -4))
  return new Response(null, { status: 404 })
}
