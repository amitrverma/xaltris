// Editorial source for the homepage. See docs/project-knowledge/homepage.md.
export const home = {
  hero: {
    eyebrow: 'Xaltris Technologies',
    lines: ['AI-Native,', 'One-Person Software', 'Engineering Team.'],
    tagline: 'I design, build and launch software for your business.',
  },
  newSoftware: {
    eyebrow: 'What do I do?',
    title: 'I turn business needs into working software.',
    paragraphs: [
      'You may have a product idea, a business process that needs automating or a customer problem that technology can solve.',
      'Whether you have a detailed set of requirements or just an idea of what you want to achieve, we can start from there and work together to determine what needs to be built.',
      'From understanding your business needs to designing, building, deploying and maintaining the software, I take care of the entire journey.',
    ],
    supportLink: { label: 'See other ways I can help', href: '/about#working' },
  },
  relationship: {
    eyebrow: 'Why Xaltris',
    title: 'What does it mean to you?',
    paragraphs: [
      'When you invest in software, the cost of engineering is only part of the equation.',
      'There is the cost of coordinating people, managing delivery and correcting avoidable omissions. There is also the cost of waiting — another month of manual operations, a delayed product launch or a business opportunity left unexplored.',
    ],
    approach: 'A one-person engineering team changes these economics. With business, product and engineering considerations coming together from the outset, less effort goes into coordination, fewer decisions are lost in translation and fewer things need to be built twice. This is the essence of my',
    approachEnding: 'approach to software delivery.',
    outcome: 'More of your time, money and attention goes towards building your software and growing your business.',
    productivity: {
      title: 'Three sources of engineering productivity',
      intro: 'Engineering productivity is not just about how quickly software can be built. It is also about how much effort goes into coordinating the work and how much of that work needs to be revisited.',
      sources: [
        ['Execution efficiency', 'AI accelerates engineering execution.'],
        ['Coordination efficiency', 'Continuity of context reduces handoffs and communication overhead.'],
        ['Quality efficiency', 'Cross-functional thinking upfront reduces avoidable rework.'],
      ],
      conclusion: 'The one-person engineering team brings together all three sources of productivity.',
    },
  },
  benefits: {
    title: 'Beyond engineering productivity',
    intro: 'The benefits extend beyond how efficiently your software gets built. They influence the quality of the software, how well it serves your business and how much of your time and attention goes into getting it built.',
    items: [
      {
        title: 'Built for production from day one',
        description: 'Even when you start small, your software is designed for real-world use. Security, reliability, maintainability and future evolution are considered from the outset.',
      },
      {
        title: 'Business-aligned engineering',
        description: 'How your business operates, makes money and serves its customers informs what I build and how I build it. Engineering decisions take into account their commercial and operational implications.',
      },
      {
        title: 'Senior expertise, hands-on',
        description: 'You work directly with me on the decisions that shape your software. I carry those decisions through design, development and day-to-day operation.',
      },
      {
        title: 'Build software without building a team',
        description: 'You stay involved in the decisions that matter to your business without having to assemble and manage an engineering team. You focus on your business while I take care of the engineering.',
      },
    ],
    link: { label: 'See client work', href: '/portfolio#startup-ai-work' },
  },
  engine: {
    eyebrow: 'How do I do it?',
    title: 'Powered by AI. Shaped by OI.',
    label: 'The Xaltris Engineering Engine',
    paragraphs: [
      'What makes it possible for me to operate as a one-person engineering team is the combination of 24 years of experience building, leading and running software systems and the engineering capacity that AI now gives me.',
      'I have built the Xaltris Engineering Engine to bring the two together. It combines my engineering practices, tools and methods of verification with the knowledge and context of your business.',
      'AI extends what I can execute independently. I decide what gets built, how it is built and when it is ready for release, guided by your business requirements and engineering considerations.',
    ],
    capabilities: [
      ['Project knowledge', 'Your business rules, requirements, constraints and acceptance criteria'],
      ['AI agents', 'Analyse, design, implement, test, deploy and investigate issues'],
      ['Engineering OS', 'Engineering practices and standards that guide AI execution.'],
      ['Engineering Kit', 'Evaluation methods, test harnesses and guardrails, versioned and runnable'],
    ],
    judgment: 'My judgement and understanding of your business guide the work.',
    feedback: 'Continuous testing, review and learning inform my engineering decisions throughout development.',
  },
  explainer: {
    'original-intelligence': { label: 'What is OI, by the way?', fragment: '' },
    'first-time-right': { label: 'First Time Right', fragment: '#ftr' },
  },
  experience: {
    eyebrow: 'Where have I done it?',
    title: 'Business needs turned into working software.',
    paragraphs: [
      'My work spans enterprise applications, digital marketplaces, AI-enabled products, learning platforms and business process automation.',
      'Explore a selection of software I have built, the business problems it addresses and the engineering thinking behind it.',
    ],
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Still have questions?',
  },
} as const
