import Link from 'next/link'
import Lifecycle from '../../components/Lifecycle'
import SiteCta from '../../components/SiteCta'
import { createPageMetadata } from '../../lib/site-metadata'

export const metadata = createPageMetadata({
  title: 'How I Work | Build, Evolve and Operate Software',
  description: 'How Amit Verma uses AI, engineering judgement and direct collaboration to build, take over and maintain software.',
  path: '/how-i-help',
  label: 'How I Work',
  socialTitle: 'From our first conversation to working software.',
})

const steps = [
  ['Understand the work', 'Show me how people do the job today, what slows them down and where mistakes happen. If you have software already, I review how it works and where it needs attention.'],
  ['Agree on a first release', 'We decide what matters most, what can wait and how we’ll know the software works. I explain the trade-offs before we commit to an approach.'],
  ['Build and review together', 'You try each change with familiar examples and tell me what needs adjusting. I check who can access the data, whether it stays accurate and what happens if something fails.'],
  ['Deploy and plan for support', 'I put the software into use and check that it works as expected. We agree on who will monitor it, how to handle problems and what your team needs if they take over.'],
]

export default function HowIWork() {
  return (
    <main className="bg-white text-[#162f2a]">
      <section className="studio-hero">
        <div className="studio-wrap">
          <p className="type-kicker text-[#edd687]">How I Work</p>
          <h1 className="mt-6 max-w-5xl font-display font-bold">From our first conversation to working software.</h1>
          <p className="type-lead mt-7 max-w-3xl">You show me how your business works. I design and build the software, you try it as we go, and I can keep looking after it once it’s in use.</p>
        </div>
      </section>
      <section className="studio-section">
        <div className="studio-wrap studio-split">
          <div><p className="studio-label">Powered by AI, Shaped by OI</p><h2 className="type-section-title">Who approves an expense when the manager is away?</h2></div>
          <div className="type-body-lg space-y-5">
            <p>I use AI to help write the code for the form, the checks and the approval emails. First, we need to agree on your rules.</p>
            <p>Can a deputy approve every expense, or only amounts below a limit? Who needs to see a record of the decision?</p>
            <p>That’s what I mean by Original Intelligence. I work through the exceptions with you, build the rules into the software and test them against the situations your team encounters.</p>
          </div>
        </div>
      </section>
      <Lifecycle expanded />
      <section className="studio-section">
        <div className="studio-wrap studio-split">
          <h2 className="type-section-title">What happens next?</h2>
          <ol className="space-y-8">
            {steps.map(([title, copy], i) => (
              <li key={title}><h3 className="type-card-title"><span className="type-meta mr-4 text-[#a53f43]">0{i + 1}</span>{title}</h3><p className="mt-3">{copy}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <section className="studio-section bg-studio text-white">
        <div className="studio-wrap studio-split">
          <h2 className="type-section-title">Is one engineer a good fit?</h2>
          <p className="type-body-lg">A standalone application, a defined workflow or ongoing care for an existing system can work well. If the deadline requires several people building in parallel, specialist expertise or round-the-clock support, I’ll explain that upfront.</p>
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
