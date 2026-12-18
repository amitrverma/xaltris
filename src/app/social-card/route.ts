import { NextRequest } from 'next/server'

import { renderSiteSocialImage } from '../../lib/site-social-image'

export function GET(request: NextRequest) {
  const label = request.nextUrl.searchParams.get('label') ?? 'Xaltris'
  const title = request.nextUrl.searchParams.get('title') ?? 'AI-Native, One-Person Software Engineering Team.'
  const description =
    request.nextUrl.searchParams.get('description') ??
    'Work directly with Amit Verma to build, improve and maintain software.'

  return renderSiteSocialImage({ label, title, description })
}
