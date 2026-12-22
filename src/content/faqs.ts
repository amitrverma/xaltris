// Condensed from f549ae3 with the current engagement terms.
export const faqs: { question: string; answer: string[]; more?: { href: string; label: string } }[] = [
  {
    question: "How can one person realistically handle everything?",
    answer: [
      "I use the Xaltris Engineering Engine to bring my engineering practices, tools and knowledge of your business together. I translate your business requirements into a system design, identify where it could fail and define how we’ll know it works.",
      "I then direct AI agents to work in parallel. While I write code, one agent can test a critical workflow and another can check how a change affects the rest of the system. I review the code and test results and decide what’s ready to ship.",
    ],
  },
  {
    question: "Why not just build an in-house tech team?",
    answer: [
      "An in-house team makes sense when you have enough sustained work to keep it busy and know which skills you need. If priorities are still shifting, hiring can take time and money while the decisions holding up delivery remain unresolved.",
      "I can help you define the first release, build it with AI agents and get it into users’ hands. Seeing which parts change most often gives you a clearer idea of who to hire first.",
      "If you already have developers, I can join them part-time as a fractional CTO. I write code alongside them, review designs and help resolve technical decisions.",
    ],
    more: { href: '/#experience', label: 'Working with your developers' },
  },
  {
    question: "Isn't hiring an agency the safer option?",
    answer: [
      "It can be, especially when the work is well defined and you need several specialists at once. I’d ask who will make the day-to-day engineering decisions and how closely they’ll work with you.",
      "When a product is still taking shape, each handoff can lose some of what you meant. With Xaltris, the person who heard your business problem is also the person designing, building and deploying the software. I use AI agents to speed up execution, and you can discuss changes directly with me as you try the product.",
    ],
  },
  {
    question: "What if you haven't worked in our domain before?",
    answer: [
      "I start by asking you and the people doing the work to walk me through a typical case, then one where the usual rules break down. That’s where I learn your terminology, constraints and exceptions.",
      "Across industries, I’ve seen familiar questions come up. Who can approve a change? If two systems disagree, which record should we trust? What happens when an integration fails?",
      "AI helps me research unfamiliar concepts. I check my assumptions with you, turn your business rules into working software and test it against those examples. A fresh perspective can also reveal steps you no longer need.",
    ],
  },
  {
    question: "What about UI and UX?",
    answer: [
      "I design and build the screens around what people need to do, from their first visit to the tasks they repeat every day. You see a working version early, so we can try a real task together and refine the experience while changes are still inexpensive.",
      "A screen that looks clear in a mockup can become awkward when someone has hundreds of records to search or needs to correct a mistake. Watching people use the software helps me spot those problems and check whether a simpler design solves them.",
      "For branding, visual identity or complex interactions, I bring in a specialist designer. I brief them on the workflows and technical constraints, then work with them to carry the design through to the finished product.",
    ],
  },
  {
    question: "Do you only build MVPs?",
    answer: [
      "No. I build and deploy software for everyday use, from customer-facing products to internal systems. Even when the first release is small, I plan for production from the first engineering decision.",
      "That means deciding who can access which data, how we’ll detect failures, how we’ll recover and where the system may come under strain as usage grows. I build those safeguards into the architecture, tests and deployment process. Before launch, I test how the software behaves when something goes wrong.",
      "AI agents help me implement changes, test them, investigate failures and document the system. Managed services and automation reduce routine operational work. I use what I’ve learnt from running production systems to determine what to check before release and what to monitor afterwards.",
      "For software I build, we can agree on ongoing support or I can help your team take over.",
    ],
    more: { href: '/portfolio#catalyser', label: 'See the Catalyser example' },
  },
  {
    question: "What happens when the product starts to grow?",
    answer: [
      "I design the first release so we can extend it as we learn how people use it. I use proven technologies, keep the architecture simple and document the decisions that will matter to the next engineer. As demand grows, we can see which parts need more capacity and where a change in design would help.",
      "Sometimes the first sign you need more people is a backlog of customer requests, even when the software itself is running smoothly. I’ll help you decide when to hire, which skills you need first and what work those engineers should own. I can walk them through the code, deployment and day-to-day operations so they can take responsibility for the product.",
    ],
  },
  {
    question: "Will I still have control over the product?",
    answer: [
      "Yes. You own the code and control the repositories, cloud accounts and data. You have access from the start and can see what’s changing and why throughout development. When an architecture decision affects cost, reliability or your future options, I explain the trade-offs so you can make an informed choice.",
      "I use standard technologies and document how the system works, how to deploy it and how to recover from a failure. If you hire developers or bring in another partner, they can pick up the work without relying on my personal accounts or having to reconstruct earlier decisions.",
    ],
  },
  {
    question: "I already have a product. Can you maintain it, add features, or take it over?",
    answer: [
      "I can take on a defined piece of work, such as stabilising a live system, finishing an application or adding a feature.",
      "I first review the code, data, dependencies and deployment process. Then we agree on what to keep, what needs fixing before we extend it and how to make changes with minimal disruption. If part of the system is fragile, I stabilise it and document how it works before building on it.",
      "I offer ongoing maintenance by separate agreement for software I build. We agree on support hours, monitoring, recovery and who responds when something goes wrong.",
    ],
  },
  {
    question: "Can you really deliver faster, cheaper, and better?",
    answer: [
      "It depends on the work. Fewer handoffs can reduce delays and rework. AI agents let me carry out several tasks in parallel, which can keep costs down when one engineer can take responsibility for the whole project.",
      "You also get to try the software early. That gives us a chance to catch misunderstandings before they become expensive to fix.",
      "Some projects need more engineers, specialist skills or a longer timeline. I’ll tell you when that’s the case. Before we start, we agree on scope, cost, timing and how we’ll judge the result.",
    ],
  },
]
