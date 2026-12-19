export const profile = {
  eyebrow: 'One-Person Boutique Software Studio',
  title: 'One-Person Software Engineering',
  titleAccent: 'Team.',
  intro: 'I’m Amit Verma, a software engineer and former Head of Engineering.',
  method: {
    eyebrow: 'One engineer',
    title: 'From the first conversation to production.',
    paragraphs: [
      'You explain how your business works directly to me. I design the solution, write and test the code, deploy it and look after it once it’s running.',
      'AI helps me implement changes and automate repetitive work. I decide how the software should behave, check the results and take responsibility for what goes live.',
    ],
    support: 'Ongoing support for software I build is by agreement.',
  },
  projects: [
    {
      name: 'Veltrix Global Connect',
      category: 'Recruitment',
      copy: 'I built a marketplace where approved employers and recruitment agencies can share candidates privately, see what’s waiting for them, and trace hiring decisions and payments. I later helped Veltrix transition the platform to its internal engineering team.',
      href: '/portfolio#veltrix',
    },
    {
      name: 'SarasAI Cloud Labs',
      category: 'Cloud training',
      copy: 'I helped build a tool that turns a lesson objective into a practical cloud lab. Instructors can review the proposed exercise before it runs, and the platform records what it creates and cleans up afterwards.',
      href: '/portfolio#sarasai',
    },
    {
      name: 'Better Corporate Life',
      category: 'Career development',
      copy: 'I built a platform that brings courses, guided exercises and coaching together. Its AI assistant uses course material and each learner’s progress to help them pick up where they left off.',
      href: '/portfolio#stocai',
    },
  ],
} as const
