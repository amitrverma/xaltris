import Link from 'next/link'
import { ArrowRight, Blocks, GitBranch, Activity } from 'lucide-react'

const stages = [
  {
    id: 'build',
    name: 'Build',
    icon: Blocks,
    problem: 'You have a product idea. What’s worth building first?',
    offer: 'Whether you’re starting from scratch or replacing a manual process, we decide what the first release must do. I design, build and launch it with you.',
    link: 'How I build from scratch',
    scope: 'Take a product from idea to launch.',
    detail: 'You bring the idea and your knowledge of the market. Together we decide what a first customer should be able to do and which features can wait. I own the product design, architecture, code, testing and deployment.',
    outcome: 'You launch a working product, with the source code and cloud accounts under your control.',
  },
  {
    id: 'evolve',
    name: 'Evolve',
    icon: GitBranch,
    problem: 'A small change puts working software at risk.',
    offer: 'I take over existing software and write tests for the work your customers depend on. I run those checks every time I add a feature, fix a bug or connect a new tool.',
    link: 'How I take over existing software',
    scope: 'Finish a prototype or extend a live product.',
    detail: 'I review the code, run the product and identify what’s worth keeping. I explain which parts need work before we add features, integrate other systems or open the product to more users.',
    outcome: 'You see the new capability working alongside the features your customers already use.',
  },
  {
    id: 'operate',
    name: 'Operate',
    icon: Activity,
    problem: 'Customers spot failures before your team does.',
    offer: 'I monitor whether customers can complete the tasks they rely on. When something breaks, I investigate, restore service and fix the underlying problem.',
    link: 'How I run software in production',
    scope: 'Keep a live product running.',
    detail: 'I take responsibility for monitoring, maintenance and releases, whether I built the software or inherited it. We agree on support hours, what needs an alert and who responds. I document how to recover if a release goes wrong.',
    outcome: 'You know who to call, what happened and what I’ve changed to prevent a repeat.',
  },
]

export default function Lifecycle({ expanded = false }: { expanded?: boolean }) {
  return (
    <section className="studio-section bg-[var(--brand-cream)]" aria-labelledby="services-title">
      <div className="studio-wrap">
        <p className="studio-label">{expanded ? 'Build · Evolve · Operate' : 'Working with Xaltris'}</p>
        <h2 id="services-title" className="type-section-title max-w-4xl">
          {expanded ? 'What I take ownership of.' : 'What’s holding your business back?'}
        </h2>
        <div className={expanded ? 'mt-8 md:mt-12' : 'mt-8 grid gap-8 lg:mt-12 lg:grid-cols-3 lg:gap-10'}>
          {stages.map(({ id, name, icon: Icon, problem, offer, link, scope, detail, outcome }) => (
            <article key={id} id={id} className={expanded
              ? 'grid scroll-mt-24 gap-5 border-t border-[var(--brand-gold)] py-8 last:pb-0 md:grid-cols-[2fr_3fr] md:gap-12 md:py-10'
              : 'flex scroll-mt-24 flex-col border-t-2 border-[var(--brand-gold)] pt-5'}>
              <div>
                <h3 className="flex items-center gap-3 font-display text-3xl font-bold md:text-4xl">
                  <Icon aria-hidden="true" className="size-8 text-studio" strokeWidth={1.6} />
                  {name}
                </h3>
                <p className="mt-4 max-w-sm text-balance text-xl leading-snug font-semibold text-studio">
                  {expanded ? scope : problem}
                </p>
              </div>
              {expanded ? (
                <div className="max-w-2xl space-y-4 text-base leading-relaxed md:text-lg">
                  <p>{detail}</p>
                  <p className="border-l-2 border-[var(--brand-gold)] pl-4 font-semibold text-studio">{outcome}</p>
                </div>
              ) : (
                <>
                  <p className="mt-3 max-w-2xl grow leading-relaxed">{offer}</p>
                  <div>
                    <Link className="studio-link" href={`/how-i-help#${id}`}>
                      {link} <ArrowRight aria-hidden="true" className="inline size-4" />
                    </Link>
                  </div>
                </>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
