import Image from 'next/image'
import Link from 'next/link'
import FaqSection from '../components/FaqSection'
import Lifecycle from '../components/Lifecycle'
import SiteCta from '../components/SiteCta'
import { createPageMetadata } from '../lib/site-metadata'

export const metadata = createPageMetadata({
  title: 'One-Person Software Engineering Team | Xaltris Technologies',
  description: 'Work directly with Amit Verma to build, improve and maintain software. AI-assisted engineering backed by over two decades of engineering and business experience.',
  path: '/',
  label: 'Xaltris Technologies',
  socialTitle: 'One-Person Software Engineering Team.',
  socialDescription: 'Powered by AI, Shaped by OI. Work directly with Amit Verma from the first conversation through deployment and maintenance.',
  absoluteTitle: true,
})

const projects = [
  ['Veltrix Global Connect', 'Recruitment marketplace', 'Employers and recruitment agencies can now share candidate details privately and track payments in one place, without piecing together emails and spreadsheets.', 'veltrix'],
  ['Better Corporate Life', 'Career development · Build & Operate', 'I built and still maintain this coaching platform. People can take a course, work through exercises with a coach and track their progress between sessions.', 'stocai'],
  ['SarasAI Cloud Labs', 'Cloud learning', 'Instructors describe what students should learn. The software drafts a hands-on exercise for the instructor to review before it sets up the cloud lab.', 'sarasai'],
]

export default function HomePage() {
  return (
    <main className="studio-home bg-white text-[#162f2a]">
      <section className="studio-hero">
        <div className="studio-wrap relative grid items-center gap-6 md:gap-12 lg:grid-cols-[1.8fr_1fr]">
          <div>
            <p className="type-kicker text-[#edd687]">Xaltris Technologies</p>
            <h1 className="mt-4 font-display font-extrabold md:mt-6">One-Person<br />Software<br />Engineering Team.</h1>
            <p className="mt-5 text-[clamp(1rem,5vw,1.35rem)] font-semibold text-[#edd687] md:mt-7 md:text-3xl">Powered by AI, Shaped by OI.</p>
            <p className="mt-1 text-sm text-white/85">(Original Intelligence)</p>
            <p className="mt-5 max-w-2xl leading-relaxed md:mt-6 md:text-lg">
              I’m Amit Verma, a software engineer. I build new software, improve existing applications and keep them running. You work directly with me.
            </p>
            <div data-contact-intro className="mt-5 flex flex-wrap items-center gap-5 text-sm md:mt-8 md:gap-6 md:text-base">
              <Link className="rounded-md bg-[#a53f43] px-4 py-3 md:px-6 font-semibold text-white hover:bg-[#8f3438]" href="/contact">Let’s talk<span className="hidden md:inline"> about your software</span> →</Link>
              <Link className="inline-flex min-h-11 items-center font-semibold underline decoration-[#d9bf69] underline-offset-8" href="/portfolio">See my work</Link>
            </div>
          </div>
          <figure className="studio-portrait">
            <Image src="/profile-assets/amit-verma.webp" alt="Amit Verma" width={640} height={800} priority className="w-full rounded-t-full" />
            <figcaption className="mt-5 flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-display text-2xl font-bold">Amit Verma</span>
              <span className="text-sm">Software engineer</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="studio-section">
        <div className="studio-wrap studio-split">
          <div>
            <p className="studio-label">What this means for you</p>
            <h2 className="type-section-title">You talk to the person writing the code.</h2>
          </div>
          <div className="type-body-lg space-y-5">
            <p>Say your team tracks orders in a spreadsheet and sometimes misses a delivery date. You show me how you work. I build a tool that flags orders at risk, and you try it with your own examples.</p>
            <p>If the warning comes too late, we can change the rule together. You spend less time explaining the same problem to different people, and you know who’s responsible for fixing it.</p>
            <Link className="studio-link" href="/how-i-help">How I work →</Link>
          </div>
        </div>
      </section>

      <section className="studio-section bg-studio text-white">
        <div className="studio-wrap">
          <p className="type-kicker mb-5 text-[#edd687]">AI + OI</p>
          <h2 className="type-section-title max-w-3xl">How one engineer can do the work of a team.</h2>
          <div className="mt-5 grid gap-5 md:mt-10 md:gap-10 md:grid-cols-2">
            {[
              ['AI', 'Artificial Intelligence', 'AI helps me explore designs, write code, test changes and automate routine tasks. That lets me do work usually shared across several roles.'],
              ['OI', 'Original Intelligence', 'I draw on over two decades of engineering and business experience to decide what fits your needs. I check the code, test how it works and take responsibility for what goes live.'],
            ].map(([initials, title, body]) => (
              <article className="border-t border-white/30 pt-4 md:pt-6" key={initials}>
                <h3 className="text-base font-semibold md:text-xl"><span className="mr-3 font-display text-3xl md:mr-4 md:text-5xl text-[#edd687]">{initials}</span>{title}</h3>
                <p className="type-body-lg mt-2 max-w-lg md:mt-5">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Lifecycle />

      <section className="studio-section">
        <div className="studio-wrap">
          <p className="studio-label">Selected work</p>
          <h2 className="type-section-title max-w-3xl">What people use it for.</h2>
          <div className="mt-6 grid gap-5 md:mt-12 md:gap-10 lg:grid-cols-3">
            {projects.map(([title, category, body, slug]) => (
              <article key={slug} className="flex flex-col border-t-2 border-[#d9bf69] pt-6">
                <p className="type-meta text-[#53675f]">{category}</p>
                <h3 className="type-card-title mt-4">{title}</h3>
                <p className="mt-4 mb-3 grow">{body}</p>
                <a className="studio-link" href={`/case-studies/${slug}-case-study.pdf`}>Read<span className="sr-only"> {title}</span> case study (PDF) ↗</a>
              </article>
            ))}
          </div>
          <div className="mt-3 md:mt-8"><Link href="/portfolio" className="studio-link">See all projects →</Link></div>
        </div>
      </section>

      <section className="studio-section bg-studio text-white">
        <div className="studio-wrap studio-split">
          <h2 className="type-section-title">What if a payment fails halfway through?</h2>
          <div className="type-body-lg space-y-5">
            <p>Your customer needs to know whether they’ve been charged. Your team needs to know whether it’s safe to try again.</p>
            <p>I plan for failures like this before launch. I test what happens when things go wrong, set up alerts and document how to recover so your team can act quickly.</p>
          </div>
        </div>
      </section>
      <section className="studio-section">
        <div className="studio-wrap studio-split">
          <div><p className="studio-label">Behind Xaltris</p><h2 className="type-section-title">Why I work this way.</h2></div>
          <div className="type-body-lg">
            <p>I run Xaltris as a one-person boutique software studio. I want to understand how the software works for you after launch. When you call about a change months later, I already know why we built it that way.</p>
            <Link href="/about" className="studio-link">More about me →</Link>
          </div>
        </div>
      </section>
      <FaqSection />
      <SiteCta />
    </main>
  )
}
