import { blogSlugs, formatBlogDate, readBlogPost } from './blog'
import { DEFAULT_AUTHOR } from './site-metadata'
import { renderSiteSocialImage } from './site-social-image'

export { SITE_SOCIAL_IMAGE_SIZE as BLOG_SOCIAL_IMAGE_SIZE } from './site-social-image'
export { blogSlugs } from './blog'

export function renderBlogSocialImage(slug: string) {
  if (!blogSlugs().includes(slug)) return new Response(null, { status: 404 })
  const { data } = readBlogPost(slug)
  const date = data.date && formatBlogDate(data.date, 'long')
  return renderSiteSocialImage({
    title: data.title ?? slug,
    label: 'Essay',
    description: date ?? DEFAULT_AUTHOR,
  })
}
