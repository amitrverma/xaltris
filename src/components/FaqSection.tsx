import JsonLd from './JsonLd'

const faqs = [
  {
    question: "How can one person cover both product and technology?",
    answer: [
      "You can bring me a product idea, a prototype or a live application. We decide who we’re building for and what the next release needs to achieve. I design, build, test and deploy it.",
      "AI agents help me explore designs, write code and run tests. I decide which risks matter, review the evidence and take responsibility for what goes live. That’s what I mean by Original Intelligence.",
    ],
  },
  {
    question: "What if the AI gets it wrong?",
    answer: [
      "We agree on examples of what must happen and what must never happen. I check the change against those examples in a separate review. If a check fails, I investigate the cause, fix it and run the checks again before release.",
    ],
  },
  {
    question: "What happens if you’re unavailable?",
    answer: [
      "We agree on support hours, who can respond and how to get the software running again. Your team keeps control of the code and cloud accounts. If you need round-the-clock cover, we should plan for additional people before launch.",
    ],
  },
  {
    question: "How much of my code and data can AI agents access?",
    answer: [
      "That depends on the tools and permissions we choose. Before sharing access, we should identify what is confidential, which environments are in scope and what has to stay outside AI tools. Please leave private data and credentials out of your first message.",
    ],
  },
  {
    question: "How do we agree on cost and availability?",
    answer: [
      "We start with one useful outcome. I review the scope, deadline and my existing commitments with you before we agree on a price and a start date. If you need ongoing support, we discuss the hours and responsibilities separately.",
    ],
  },
  {
    question: "What happens after launch?",
    answer: [
      "We decide who monitors the software, handles incidents and makes updates. I can stay involved under an agreed support arrangement or walk your team through running the system.",
    ],
  },
  {
    question: "What’s the difference between Build and Fractional CTO?",
    answer: [
      "With Build, I’m your engineer. We agree on what the first version needs to do, then I design, build, test and launch it. I can also maintain it afterwards.",
      "As your Fractional CTO, I work part-time with your own engineering team. Your engineers build the software. I guide technical decisions, mentor engineers and help you decide who to hire as you grow.",
    ],
  },
  {
    question: "Why not hire a full-time CTO or build a larger team?",
    answer: [
      "A full-time CTO makes sense when your business needs someone leading technology every day. A larger team can make sense when several parts of the system need to move forward at once.",
      "For a standalone application or a specific business process, one engineer may be enough. We’ll look at scope, timelines and support needs together. If you need more capacity, I’ll say so before we start.",
    ],
  },
  {
    question: "Would an agency be a better fit?",
    answer: [
      "An agency may suit you better if you need several specialists working in parallel or round-the-clock support.",
      "Xaltris works well when one engineer can own the work. You work directly with me to shape a new product or improve one you already have.",
    ],
  },
  {
    question: "Do you only work on MVPs?",
    answer: [
      "No. I build new software, improve existing applications and look after systems already in use. For example, I built Better Corporate Life and continue to maintain it.",
      "If you have an AI-built prototype, Vibe to Viable focuses on the work needed before a wider release, including access controls, data integrity, recovery from failures and tests for critical workflows.",
    ],
  },
  {
    question: "Will I retain control of the product?",
    answer: [
      "Yes. You retain control of your code repositories, cloud accounts and data. I explain the trade-offs behind important decisions so you can make informed choices about the product.",
      "If you bring development in-house later, I can walk your engineers through the code, architecture, deployment instructions and day-to-day maintenance.",
    ],
  },
  {
    question: "I already have a product. Can you work with it?",
    answer: [
      "Yes. I can take over a codebase, finish an incomplete application, investigate reliability issues or add features and integrations.",
      "I start by reviewing how the system runs and what people depend on. We agree on what to keep and what to fix first. If you need ongoing support, we can also plan for monitoring, updates and troubleshooting.",
    ],
  },
]

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer.join(' '),
    },
  })),
}

export default function FaqSection() {
  return (
    <section className="border-t border-[#d7ddd6] bg-[#f7f2ea] px-4 py-9 text-[#183a34] md:px-6 md:py-24">
      <JsonLd data={faqStructuredData} />
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 max-w-3xl md:mb-14">
          <p className="type-kicker text-[#53675f]">Frequently asked questions</p>
          <h2 className="type-section-title mt-4">Working with one engineer.</h2>
        </div>

        <div className="grid gap-2 md:gap-4">
          {faqs.map((faq, index) => (
            <details key={faq.question} className="group rounded-lg border border-[#d7ddd6] bg-white px-3 py-3 md:px-6 md:py-5 transition-colors open:border-[#cc595a]/40">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-2 md:gap-5 rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a53f43] focus-visible:ring-offset-4">
                <span className="flex items-start gap-3 md:gap-4">
                  <span className="mt-0.5 hidden md:inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-studio text-sm font-bold text-white">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-base font-semibold leading-6 md:text-xl md:font-normal md:leading-7 text-[#183a34]">{faq.question}</span>
                </span>
                <span className="mt-1 text-2xl font-light leading-none text-[#cc595a] transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
              </summary>

              <div className="space-y-4 md:pl-12 pr-2 pt-5 text-base leading-7 text-[#53675f] sm:pr-8">
                {faq.answer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
