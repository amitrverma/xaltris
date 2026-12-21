// Editorial source for the homepage. See docs/project-knowledge/homepage.md.
export const home = {
  hero: {
    eyebrow: 'Xaltris Technologies',
    lines: ['AI-Native,', 'One-Person Software', 'Engineering Team.'],
    tagline: {
      first: { text: 'Powered by', emphasis: 'AI' },
      second: { text: 'Shaped by', emphasis: 'OI' },
    },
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
      'The opportunity with a one-person engineering team is to reduce these overheads, allowing more of your time, money and attention to go towards building your software and growing your business.',
    ],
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
        description: 'You get the benefit of 24 years of experience building, leading and running software systems, applied directly to the design, development and operation of your software.',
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
      'AI extends what I can execute independently. My engineering experience and understanding of your business guide what gets built, how it is built and when it is ready for release.',
    ],
    capabilities: [
      ['Project knowledge', 'Your business rules, requirements, constraints and acceptance criteria'],
      ['AI agents', 'Analyse, design, implement, test, deploy and investigate issues'],
      ['Engineering OS', 'Two decades of engineering practices, codified as standards agents follow'],
      ['Engineering Kit', 'Evaluation methods, test harnesses and guardrails, versioned and runnable'],
    ],
    judgment: 'My experience and knowledge of your business guide the work.',
    feedback: 'Continuous testing, review and learning inform my engineering decisions throughout development.',
  },
  originalIntelligence: {
    title: 'What is OI, by the way?',
    intro: 'Building software involves far more than writing code. It requires multiple perspectives — business, product, user experience, architecture, security, quality and operations. This is why we traditionally bring together cross-functional engineering teams.',
    definition: 'Over the last 24 years, I have worked across these disciplines, both building software myself and leading teams that build it. The ability to bring these perspectives together, understand their interplay and make informed engineering decisions is what I call OI, or the Original Intelligence.',
    example: {
      title: 'OI in action',
      label: 'A seemingly simple business requirement',
      requirement: 'Allow customers to cancel their orders.',
      description: 'While the business intent is clear, translating it into working software requires answering several questions. Each discipline looks at the same requirement from a different perspective.',
      perspectives: [
        ['Business', 'When can an order be cancelled?'],
        ['Product', 'Should partial cancellations be supported?'],
        ['UX', 'How do we prevent accidental cancellations?'],
        ['Architecture', 'What if fulfilment has already started?'],
        ['Data', 'How do we preserve transaction history?'],
        ['Integration', 'How are payments and refunds handled?'],
        ['Security', 'Who is authorised to cancel?'],
        ['Quality', 'What about simultaneous cancellation requests?'],
        ['Operations', 'How do we recover from failed refunds?'],
        ['Commercial', 'Who absorbs the payment gateway charges?'],
      ],
    },
    takeaway: {
      title: 'Cross-functional engineering thinking',
      lead: 'Multiple interconnected perspectives. One informed solution.',
      paragraphs: [
        'The answers to these questions are not independent of each other. A decision made from one perspective often has implications across several others.',
        'OI is not merely the ability to perform multiple roles. It is the ability to think across their boundaries.',
      ],
    },
  },
  firstTimeRight: {
    title: 'First Time Right!',
    paragraphs: [
      'The real cost of getting software wrong is rarely limited to fixing the code. It can mean revisiting business decisions, redesigning parts of the application, delaying a release or disrupting an existing business operation.',
      'By considering the broader implications of a requirement before building it, I aim to reduce the likelihood of these situations.',
      "First Time Right doesn't mean getting everything perfect on the first attempt. There will always be iteration as we learn more about your business and how people use the software.",
    ],
    comparison: {
      title: 'Not all iteration is the same.',
      rework: {
        title: 'Avoidable rework',
        steps: ['Design and build', 'Discover an avoidable omission', 'Revisit design and code'],
        outcome: 'Time spent revisiting earlier work',
      },
      iteration: {
        title: 'Productive iteration',
        steps: ['Design and build', 'Learn through testing and use', 'Refine and extend software'],
        outcome: 'Time spent moving the software forward',
      },
    },
    conclusion: 'First Time Right means spending more of your time and investment on moving the software forward, rather than revisiting decisions that could have been better informed in the first place.',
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
