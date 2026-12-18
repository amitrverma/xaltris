import Link from 'next/link'
import Lifecycle from '../../components/Lifecycle'
import SiteCta from '../../components/SiteCta'
import { createPageMetadata } from '../../lib/site-metadata'

export const metadata = createPageMetadata({
  title: 'How I Work | Build, Evolve and Operate Software',
  description: 'How Amit Verma uses AI, engineering judgement and direct collaboration to build, take over and maintain software.',
  path: '/how-i-help',
  label: 'How I Work',
  socialTitle: 'One engineer, from the first conversation to production.',
})

const steps = [
  ['Define the opportunity', 'Who would choose your product, what would they use it for and why would they come back? We identify the assumption that matters most to your business.', 'A clear description of your first customer and what the product needs to prove.'],
  ['Choose the first release', 'I map the shortest path from someone discovering your product to getting value from it. We decide what to build now and what can wait for customer feedback.', 'A release plan with a scope, cost and timeline.'],
  ['Build the product', 'I design the architecture and direct AI agents to build and test the product. You put a working version in front of prospective customers while we can still change direction.', 'Working software you can test with your first users.'],
  ['Verify it’s ready', 'I test the product against the rules we agreed on. Can a customer see another company’s data? Can someone lose their work if the connection drops mid-save?', 'Test results, remaining risks and my recommendation on whether to launch.'],
  ['Launch and learn', 'I deploy the product and check that customers can use it end to end. We review where they get stuck and decide what to improve next.', 'A live product and a plan for ongoing support or handover to your team.'],
]

export default function HowIWork() {
  return (
    <main className="bg-white text-[#162f2a]">
      <section className="studio-hero">
        <div className="studio-wrap">
          <p className="type-kicker text-[#edd687]">How I Work</p>
          <h1 className="mt-6 max-w-5xl font-display font-bold">One engineer, from the first conversation to production.</h1>
          <p className="type-lead mt-7 max-w-3xl">You work directly with me. We decide what the product needs to do. I direct the AI agents, review their work and take responsibility for the release.</p>
        </div>
      </section>
      <section className="studio-section">
        <div className="studio-wrap studio-split">
          <div>
            <p className="studio-label">The Xaltris Engineering Engine</p>
            <h2 className="type-section-title">From a product idea to your first customers.</h2>
            <div className="type-body-lg mt-6 space-y-4">
              <p>You can start with an idea. You don’t need a specification, a prototype or an engineering team.</p>
              <p>My Engineering OS brings two decades of experience to decisions about what to build first, how to design it and where it might fail. The Engineering Kit tests what the AI agents build against the rules we agree on.</p>
              <p>Already have a product? We pick up where you are, whether that’s finishing a prototype, adding a capability or taking over live operations.</p>
            </div>
            <Link className="studio-link" href="/#examples">See the Engineering Engine in action →</Link>
          </div>
          <ol className="space-y-7">
            {steps.map(([title, copy, result], i) => (
              <li className="border-t border-[var(--brand-gold)] pt-4" key={title}>
                <h3 className="type-card-title"><span className="type-meta mr-4 text-[#a53f43]">0{i + 1}</span>{title}</h3>
                <p className="mt-2">{copy}</p>
                <p className="mt-2 font-semibold text-studio">{result}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Lifecycle expanded />
      <section className="studio-section">
        <div className="studio-wrap studio-split">
          <h2 className="type-section-title">What do we agree on before I start?</h2>
          <div className="type-body-lg space-y-4">
            <p>We define the first piece of work, what it will cost and how much time it needs. If the scope changes, we discuss the effect on cost and delivery before going ahead.</p>
            <p>We also identify sensitive information and decide which tools can access it. You keep control of your repositories, cloud accounts and data.</p>
            <p>If your engineers take over, I can walk them through the decisions, deployment steps and recovery procedures.</p>
          </div>
        </div>
      </section>
      <section className="studio-section bg-studio text-white">
        <div className="studio-wrap studio-split">
          <h2 className="type-section-title">Is one engineer a good fit?</h2>
          <p className="type-body-lg">I can take a new product from idea to launch, extend an existing application or keep it running. If your timeline calls for several engineers working in parallel, specialist expertise or round-the-clock support, I’ll explain that upfront.</p>
        </div>
      </section>
      <section className="studio-section">
        <div className="studio-wrap">
          <h2 className="type-section-title">Two other ways I can help.</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <article><h3 className="type-card-title">Vibe to Viable</h3><p className="mt-3">Have a working AI-built application? I can address security, reliability and maintainability before people depend on it.</p><Link className="studio-link" href="/vibe-to-viable">Explore Vibe to Viable →</Link></article>
            <article><h3 className="type-card-title">Fractional CTO</h3><p className="mt-3">Growing an engineering team? I can work as your part-time chief technology officer, helping your engineers make decisions, plan releases and take on more responsibility.</p><Link className="studio-link" href="/fractional-cto">Explore Fractional CTO →</Link></article>
          </div>
        </div>
      </section>
      <SiteCta />
    </main>
  )
}
