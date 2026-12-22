import type { Metadata } from 'next'

export const SITE_URL = 'https://xaltris.com'
export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const AMIT_PERSON_ID = `${SITE_URL}/about#amit-verma`
export const DEFAULT_AUTHOR = 'Amit Verma'

export type PageMetadataOptions = {
  title: string
  description: string
  path: string
  label?: string
  socialTitle?: string
  socialDescription?: string
  absoluteTitle?: boolean
}

export function cardKey(path: string) {
  return path === '/' ? 'home' : path.slice(1).replace('/', '-')
}

// A new image address lets crawlers refresh cards without changing shared page URLs.
export const CARD_PREFIX = 'v2-'

export function cardUrl(path: string) {
  return SITE_URL + '/cards/' + CARD_PREFIX + cardKey(path) + '.png'
}

export function createPageMetadata({
  title,
  description,
  path,
  socialTitle = title,
  socialDescription = description,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const pageUrl = new URL(path, SITE_URL).toString()
  const imageUrl = cardUrl(path)
  const imageAlt = path === '/' ? socialTitle + ' Amit Verma, Xaltris.' : socialTitle + ' — Xaltris'

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url: pageUrl,
      siteName: 'Xaltris',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
          type: 'image/png',
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: socialDescription,
      images: [
        {
          url: imageUrl,
          alt: imageAlt,
        },
      ],
    },
  }
}
