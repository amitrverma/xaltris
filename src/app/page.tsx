import Testimonials from '../components/Testimonials'
import EngineeringEngine from '../components/EngineeringEngine'
import EngineExamples from '../components/EngineExamples'
import Link from 'next/link'
import FaqSection from '../components/FaqSection'
import Lifecycle from '../components/Lifecycle'
import { selectedWork } from '../lib/products'
import SiteCta from '../components/SiteCta'
import { createPageMetadata } from '../lib/site-metadata'

export const metadata = createPageMetadata({
  title: 'AI-Native, One-Person Software Engineering Team | Xaltris Technologies',
  description: 'Work directly with Amit Verma, a former Head of Engineering who builds and runs software for businesses using AI agents and battle-tested engineering practices.',
  path: '/',
  label: 'Xaltris Technologies',
  socialTitle: 'AI-Native, One-Person Software Engineering Team.',
  socialDescription: 'Powered by AI, Shaped by OI. Work directly with Amit Verma from the first conversation through deployment and maintenance.',
  absoluteTitle: true,
})

export default function HomePage() {
  return (
    <main className="studio-home [--hero-gap:2rem] xl:[--hero-gap:3rem] bg-white text-[#162f2a]">
      <section className="studio-hero home-hero">
        <div className="studio-wrap relative grid items-start gap-[var(--hero-gap)] lg:grid-cols-[minmax(0,46fr)_minmax(0,54fr)] lg:pt-9">
          <div className="@container">
            <p className="studio-label">Xaltris Technologies</p>
            <h1 className="mt-4 font-display font-extrabold md:mt-6" style={{ fontSize: 'min(7.9cqw, 3.5rem)', lineHeight: 1.08 }}>
              AI-Native, <br />One-Person <br />Software Engineering Team.
            </h1>
            <p className="mt-5 text-[clamp(1rem,4.25cqw,1.5rem)] leading-snug font-semibold italic text-[var(--brand-gold)] md:mt-6">Powered by AI, Shaped by OI.</p>
            <p className="mt-4 max-w-2xl text-[clamp(1rem,3.1cqw,1.0625rem)] leading-relaxed">
              I’m Amit Verma. I build, improve and keep software running. You work directly with me from idea to software in production.
            </p>
            <div data-contact-intro className="mt-5 flex flex-wrap items-center gap-5 text-sm md:mt-7 xl:gap-6 xl:text-[0.9375rem]">
              <Link className="rounded-md bg-[#a53f43] px-4 py-3 xl:px-6 font-semibold text-white hover:bg-[#8f3438]" href="/contact">Let’s talk<span className="hidden md:inline"> about your software</span> →</Link>
              <Link className="inline-flex min-h-11 items-center font-semibold text-[var(--brand-green)] underline decoration-[#d9bf69] decoration-2 underline-offset-8 hover:decoration-current" href="#examples">See examples</Link>
            </div>
          </div>
          <EngineeringEngine />
        </div>
      </section>

      <Lifecycle />
      <EngineExamples />

      <section className="studio-section mb-10 bg-[var(--brand-cream)] md:mb-16">
        <div className="studio-wrap">
          <p className="studio-label">Selected work</p>
          <h2 className="type-section-title">Products and platforms I’ve built.</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {selectedWork.map(({ id, kind, title, category, summary }) => (
              <article key={id} className="flex flex-col border-t-2 border-[var(--brand-gold)] pt-5">
                <p className="studio-label">{kind}</p>
                <h3 className="type-card-title">{title}</h3>
                <p className="mt-1 text-sm font-semibold text-studio">{category}</p>
                <p className="mt-4 grow leading-relaxed">{summary}</p>
                <Link className="studio-link" href={`/case-studies/${id}`}>Read case study<span className="sr-only"> for {title}</span> →</Link>
              </article>
            ))}
          </div>
          <div className="mt-3 md:mt-8"><Link href="/portfolio" className="studio-link">See all projects →</Link></div>
        </div>
      </section>

      <Testimonials audience="clients" />
      <section className="studio-section bg-studio text-white">
        <div className="studio-wrap studio-split">
          <div>
            <p className="type-kicker mb-5 text-[#edd687]">Working together</p>
            <h2 className="type-section-title">What do you want to build?</h2>
          </div>
          <div className="type-body-lg space-y-5">
            <p>Tell me about the product you have in mind and who it’s for. We’ll work out what the first release needs to prove and what to put in customers’ hands first.</p>
            <p>Already have a product? Let’s look at what your customers need next and what has to keep working as we build it.</p>
            <Link className="inline-flex min-h-11 items-center font-semibold underline decoration-[#edd687] underline-offset-8" href="/how-i-help">How we’ll work together →</Link>
          </div>
        </div>
      </section>
      <section className="studio-section">
        <div className="studio-wrap studio-split">
          <div>
            <p className="studio-label">Behind Xaltris</p>
            <h2 className="type-section-title">From Head of Engineering to a team of one.</h2>
          </div>
          <div className="type-body-lg">
            <p>After years of leading engineering teams, I wanted to build products myself again. AI gave me a way to stay hands-on from the first sketch through launch and beyond. That’s why I founded Xaltris.</p>
            <Link href="/about" className="studio-link">Why I made the leap →</Link>
          </div>
        </div>
      </section>
      <FaqSection />
      <SiteCta />
    </main>
  )
}
