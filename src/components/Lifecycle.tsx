import Link from 'next/link'

const stages = [
  {
    name: 'Build',
    heading: 'Build something new.',
    intro: 'I can build your first product, give customers a self-service portal or replace a spreadsheet your team has outgrown.',
    detail: 'We agree on the first task someone should be able to complete. I design and build that part first so you can try it before we add more.',
  },
  {
    name: 'Evolve',
    heading: 'Improve software you already have.',
    intro: 'I can take over an unfinished application, fix recurring problems, add features or connect it to other tools.',
    detail: 'I review the code and reproduce the problems you’ve seen. I add tests for the parts you rely on so we can improve the software without losing what already works.',
  },
  {
    name: 'Operate',
    heading: 'Keep your software running reliably.',
    intro: 'I monitor your application, investigate problems, apply security updates and make day-to-day improvements.',
    detail: 'We agree on support hours, what needs monitoring and how to report a problem. Better Corporate Life is one platform I built and continue to maintain.',
  },
]

export default function Lifecycle({ expanded = false }: { expanded?: boolean }) {
  return (
    <section className="studio-section bg-[#f7f2ea]">
      <div className="studio-wrap">
        <p className="studio-label">Build · Evolve · Operate</p>
        <h2 className="type-section-title max-w-3xl">Where do you need help?</h2>
        <p className="type-body-lg mt-5 max-w-2xl">You can start with an idea, an unfinished application or software your business already relies on.</p>
        <div className="mt-5 md:mt-10">
          {stages.map(({ name, heading, intro, detail }, index) => (
            <article key={name} id={name.toLowerCase()} className="scroll-mt-24 border-t border-[#bbc9c0]">
              {!expanded && (
                <details className="group md:hidden">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 py-3">
                    <span className="font-display text-2xl font-bold"><span className="type-meta mr-4 align-middle font-sans text-[#a53f43]">0{index + 1}</span>{name}</span>
                    <span className="text-2xl text-[#a53f43] group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="type-body">{intro}</p>
                  <Link className="studio-link mb-4" href={`/how-i-help#${name.toLowerCase()}`}>How I {name.toLowerCase()} software →</Link>
                </details>
              )}
              <div className={`${expanded ? 'grid' : 'hidden'} gap-3 py-5 md:grid md:grid-cols-[1fr_2fr] md:gap-4 md:py-8`}>
                <h3 className="font-display text-4xl font-bold">
                  <span className="type-meta mr-5 align-middle font-sans text-[#a53f43]">0{index + 1}</span>{name}
                </h3>
                <div className="max-w-2xl">
                  <p className="text-xl font-semibold">{heading}</p>
                  <p className="type-body-lg mt-2">{intro}</p>
                  {expanded ? <p className="type-body-lg mt-3">{detail}</p> :
                    <Link className="studio-link" href={`/how-i-help#${name.toLowerCase()}`}>How I {name.toLowerCase()} software →</Link>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
