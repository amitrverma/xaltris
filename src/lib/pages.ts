import type { PageMetadataOptions } from './site-metadata'

export const pages = {
  home: {
    title: 'AI-Native, One-Person Software Engineering Team | Xaltris Technologies',
    description: 'Amit Verma builds new products and internal tools, improves existing software and works alongside developers as a hands-on fractional CTO.',
    path: '/',
    label: 'Software engineering',
    socialTitle: 'AI-Native, One-Person Software Engineering Team.',
    socialDescription: 'Work directly with Amit Verma to build software for your business or bring hands-on technical leadership to your team.',
    absoluteTitle: true,
  },
  about: {
    title: "About Amit Verma",
    description: "Why Amit Verma went from Head of Engineering to founding Xaltris, an AI-native, one-person software engineering team.",
    path: "/about",
    label: "About Amit",
    socialTitle: "From Head of Engineering to a team of one.",
  },
  blog: {
    title: 'Amit Verma’s blog on technology, work and science',
    description:
      'Essays from Amit Verma on technology, work, organizations, science, history, and the human patterns that connect them.',
    path: '/blog',
    label: 'Amit’s Notes',
    socialTitle: 'Essays on technology, work and science.',
  },
  contact: {
    title: "Contact Amit Verma",
    description:
      "Contact Amit Verma about a new product, changes to existing software or hands-on technical leadership for your team.",
    path: "/contact",
    label: "Contact",
    socialTitle: "Let’s talk about your software.",
  },
  for_good: {
    title: "The Good Code Project",
    description:
      "The Good Code Project offers pro bono software engineering for community and environmental initiatives. Nominate a project for Amit Verma to consider.",
    path: "/for-good",
    label: "For Good",
    socialTitle: "The Good Code Project",
  },
  fractional_cto: {
    title: "Fractional CTO for Growing Engineering Teams",
    description:
      "Amit Verma works part-time as a hands-on fractional CTO, writing code alongside your developers, guiding architecture and mentoring engineers.",
    path: "/fractional-cto",
    label: "Fractional CTO",
    socialTitle: "Build and scale your engineering team.",
    socialDescription:
      "I work alongside your developers, writing code, guiding architecture and helping your team ship reliably.",
  },
  portfolio: {
    title: 'Software engineering projects and case studies',
    description: 'See how I built a hiring marketplace for Veltrix, a cloud lab tool for SarasAI and a coaching platform for Better Corporate Life.',
    path: '/portfolio',
    label: 'Portfolio',
    socialTitle: 'Software I’ve built for clients.',
  },
  privacy: {
    title: "Privacy Policy",
    description: "Privacy policy for Xaltris Technologies.",
    path: "/privacy",
    label: "Legal",
  },
  terms: {
    title: "Terms of Use",
    description: "Terms of use for Xaltris Technologies.",
    path: "/terms",
    label: "Legal",
  },
  vibe_to_viable: {
    title: "Vibe to Viable | AI-built app review and launch preparation",
    description: "Amit Verma reviews, fixes and tests your AI-built application before launch, focusing on access, data protection and reliability.",
    path: "/vibe-to-viable",
    label: "Vibe to Viable",
    socialTitle: "Your AI-built app works. Now make it dependable.",
    socialDescription: "Find and fix problems before customers depend on your app.",
  },
  profile: {
    path: '/profile',
    title: 'Amit Verma · AI-Native, One-Person Software Engineering Team',
    description: 'Amit Verma designs, builds, deploys and maintains software independently.',
    label: 'Engineer profile',
    socialTitle: 'Amit Verma · Software engineer',
  },
} satisfies Record<string, PageMetadataOptions>
