import { pages } from '@/lib/pages'
import { blogSlugs, renderBlogSocialImage } from '@/lib/blog-social-image'
import { CARD_PREFIX, cardKey, type PageMetadataOptions } from '@/lib/site-metadata'
import { renderSiteSocialImage } from '@/lib/site-social-image'

export const dynamic = 'force-static'
export const dynamicParams = false

const cards: PageMetadataOptions[] = Object.values(pages)

export function generateStaticParams() {
  return [...cards.map(page => page.path), ...blogSlugs().map(slug => '/blog/' + slug)]
    .flatMap(path => {
      const file = cardKey(path) + '.png'
      return [{ file }, { file: CARD_PREFIX + file }]
    })
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file: requested } = await params
  const file = requested.startsWith(CARD_PREFIX) ? requested.slice(CARD_PREFIX.length) : requested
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
