// Editorial source for the homepage. See docs/project-knowledge/homepage.md.
export const home = {
  hero: {
    eyebrow: 'Xaltris Technologies',
    lines: ['AI-Native,', 'One-Person Software', 'Engineering Team.'],
    description: 'I design, build, deploy and maintain software — independently.',
  },
  relationship: {
    eyebrow: 'Why Xaltris',
    title: 'One engineer. A direct working relationship.',
    intro: 'I’m Amit Verma. You work directly with me from our first conversation through release. What I learn about your business shapes the architecture, the code and the way I test your software.',
    scope: 'That applies whether you’re launching a first product, building an internal tool or extending an existing system. For software I build, we can agree on ongoing support after launch.',
  },
  benefits: [
    {
      title: 'Single-point accountability',
      description: 'I own the engineering decisions and the outcome, from your first requirement through release.',
    },
    {
      title: 'No handoffs',
      description: 'You speak directly to the engineer writing the code. Changes and questions reach me without passing through intermediaries.',
    },
    {
      title: 'Faster execution',
      description: 'AI agents let me work on several parts of your software in parallel without growing the team at the same pace.',
    },
    {
      title: 'Business-aligned engineering',
      description: 'How your business works informs my choice of architecture, technology and implementation.',
    },
    {
      title: 'Production-ready from day one',
      description: 'From day one, I build in what your software needs to go live and stay reliable, including security, monitoring and recovery.',
    },
  ],
  approach: {
    eyebrow: 'OI + AI',
    title: 'How one engineer can do the work of a team.',
    columns: [
      {
        initials: 'OI',
        name: 'Original Intelligence',
        description: 'Over two decades of building and running software have shaped my engineering judgment, practices and approach to solving business problems. I call this Original Intelligence.',
      },
      {
        initials: 'AI',
        name: 'Artificial Intelligence',
        description: 'AI agents extend my engineering capacity. I direct them across requirements analysis, architecture, development, verification, deployment and operations.',
      },
    ],
    transition: 'I built the Xaltris Engineering Engine to bring the two together. It gives the agents the business context and engineering standards I use in my own work.',
  },
  engine: {
    eyebrow: 'How I work',
    title: 'The Xaltris Engineering Engine.',
    intro: 'We agree on what your software needs to do, the constraints it must meet and how we’ll know it works. Those decisions stay with your project.',
    verification: 'I use those criteria to check what the agents and I build. I review the code and test results before deciding what’s ready to release.',
    capabilities: [
      ['Project knowledge', 'Your business rules, requirements, constraints and acceptance criteria'],
      ['AI agents', 'Analyse, design, implement, test, deploy and investigate issues'],
      ['Engineering OS', 'Two decades of engineering practices, codified as standards agents follow'],
      ['Engineering Kit', 'Evaluation methods, test harnesses and guardrails, versioned and runnable'],
    ],
    judgment: 'My experience and knowledge of your business guide the work.',
    feedback: 'Test results and reviews guide my decisions as we build.',
  },
  experience: {
    eyebrow: 'Experience & selected work',
    title: 'An engineer first.',
    lead: '20+ years of experience',
    description: 'building and running software, from enterprise platforms at BNY Mellon and Capita to hands-on product engineering for early-stage businesses.',
    projects: [
      { title: 'B2B hiring platform', category: 'Marketplace', href: '/portfolio#veltrix' },
      { title: 'AI-enabled learning and coaching', category: 'Product engineering', href: '/portfolio#stocai' },
      { title: 'Multi-tenant product architecture', category: 'Production engineering', attribution: 'Earlier corporate work' },
    ],
    invitation: 'I can also work alongside them as a hands-on fractional CTO.',
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    title: 'Working with one engineer.',
  },
} as const
