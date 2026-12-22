import type { PageMetadataOptions } from './site-metadata'
import { home } from '../content/homepage'

export const pages = {
  home: {
    title: 'AI-Native, One-Person Software Engineering Team | Xaltris Technologies',
    description: 'Amit Verma builds new products and internal tools, improves existing software and works alongside developers as a hands-on fractional CTO.',
    path: '/',
    label: 'Software engineering',
    socialTitle: home.hero.lines.join(' '),
    socialDescription: home.hero.tagline,
    absoluteTitle: true,
  },
  about: {
    title: "About Amit Verma",
    description: "Why Amit Verma went from Head of Engineering to founding Xaltris, an AI-native, one-person software engineering team.",
    path: "/about",
    label: "About Amit",
    socialTitle: "I've built software. I've built teams.",
  },
  ai_oi: {
    title: 'Powered by AI. Shaped by OI. | Xaltris Technologies',
    absoluteTitle: true,
    socialTitle: 'Powered by AI. Shaped by OI.',
    socialDescription: 'How I combine Original Intelligence, AI-powered execution and knowledge of your business to build software.',
    description: 'How Xaltris combines cross-functional engineering judgement, AI coding agents and an evolving engineering system to build software.',
    label: 'AI & OI',
    path: '/ai-oi',
  },
  blog: {
    title: 'Amit Verma’s blog on technology, work and science',
    description: 'Essays from Amit Verma on technology, work, organizations, science, history, and the human patterns that connect them.',
    path: '/blog',
    label: 'Amit’s Notes',
    socialTitle: 'Essays on technology, work and science.',
    socialDescription: 'Amit Verma writes about building software, the way people work and the detours into science and history that keep him curious.',
  },
  contact: {
    title: "Contact Amit Verma",
    description:
      "Contact Amit Verma about a new product, changes to existing software or hands-on technical leadership for your team.",
    path: "/contact",
    label: "Contact",
    socialTitle: "Let’s talk about your software.",
    socialDescription: "Tell me what you’re trying to do and what’s getting in the way. I’ll let you know if I can help and where I’d start.",
  },
  for_good: {
    title: "The Good Code Project",
    description:
      "The Good Code Project offers pro bono software engineering for community and environmental initiatives. Nominate a project for Amit Verma to consider.",
    path: "/for-good",
    label: "For Good",
    socialTitle: "The Good Code Project",
    socialDescription: "Nominate a community or environmental initiative for pro bono software engineering from Xaltris.",
  },
  fractional_cto: {
    title: "Fractional CTO for Growing Engineering Teams",
    description: "Amit Verma works part-time as a hands-on fractional CTO, writing code alongside your developers, guiding architecture and mentoring engineers.",
    path: "/fractional-cto",
    label: "Fractional CTO",
    socialTitle: "Build and scale your engineering team.",
    socialDescription: "I work alongside your developers, writing code, guiding architecture and helping your team ship reliably.",
  },
  portfolio: {
    title: 'Software engineering portfolio',
    description: 'See how I built a hiring marketplace for Veltrix, a cloud lab tool for SarasAI and a coaching platform for Better Corporate Life.',
    path: '/portfolio',
    label: 'Portfolio',
    socialTitle: 'Software I’ve built.',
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
} satisfies Record<string, PageMetadataOptions>
