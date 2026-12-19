import withMDX from '@next/mdx'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Keep production builds from replacing the running Turbopack server's manifests.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  pageExtensions: ['ts', 'tsx', 'mdx'],
  output: 'standalone', // literal string, not general string

  async redirects() {
    const legacyStudies = ['veltrix', 'sarasai', 'stocai', 'corporate-longitudinal']
    const retiredStudies = ['ferox', 'neurocient']
    return [...legacyStudies.map(slug => ({
      source: `/case-studies/${slug}-case-study.pdf`,
      destination: `/portfolio#${slug === 'corporate-longitudinal' ? 'featured-foundation' : slug}`,
      permanent: true,
    })), ...retiredStudies.flatMap(slug => [slug, slug + '-case-study.pdf'].map(path => ({
      source: `/case-studies/${path}`,
      destination: '/portfolio',
      permanent: true,
    }))), {
      source: '/case-studies/xaltris-technologies.pdf',
      destination: '/profile-assets/xaltris-profile.pdf',
      permanent: true,
    }]
  },

  async rewrites() {
    return [
      {
        source: '/ingest/static/:path*',
        destination: 'https://eu-assets.i.posthog.com/static/:path*',
      },
      {
        source: '/ingest/:path*',
        destination: 'https://eu.i.posthog.com/:path*',
      },
    ]
  },

  // This is required to support PostHog trailing slash API requests
  skipTrailingSlashRedirect: true,
}

export default withMDX()(nextConfig)
