import { pages } from '@/lib/pages'
import { renderSiteSocialImage } from '@/lib/site-social-image'

// Keep previously shared URLs usable without rendering user-supplied text.
export const dynamic = 'force-static'

export function GET() {
  const { label, socialTitle, socialDescription } = pages.home
  return renderSiteSocialImage({ portrait: true, label, title: socialTitle, description: socialDescription })
}
