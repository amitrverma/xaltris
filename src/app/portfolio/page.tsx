import CorporateExperience from '@/components/CorporateExperience'
import PageIntro from '@/components/PageIntro'
import PortfolioProjects from '@/components/PortfolioProjects'
import SiteCta from '@/components/SiteCta'
import { diagrams } from '@/components/StudyDiagrams'
import Testimonials from '@/components/Testimonials'
import { overviews } from '@/content/study-overviews'
import { pages } from '@/lib/pages'
import { selectedWork } from '@/lib/products'
import { createPageMetadata } from '@/lib/site-metadata'

export const metadata = createPageMetadata(pages.portfolio)

const examples = selectedWork.map(project => {
  const Illustration = diagrams[project.id]
  const { stack, label } = overviews[project.id]
  return { ...project, stack, illustrationLabel: label, illustration: <Illustration labelledBy={`${project.id}-diagram-label`} compact /> }
})

export default function PortfolioPage() {
  return (
    <main className="bg-white text-foreground">
      <PageIntro eyebrow="Portfolio">
        <div className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
          <h1 className="font-display font-bold text-balance">Software I’ve built.</h1>
          <p className="type-lead max-w-2xl border-t border-[var(--surface-divider)] pt-5 text-foreground lg:pt-6">
            Selected client and independent projects, alongside enterprise software I helped deliver in earlier roles.
          </p>
        </div>
      </PageIntro>

      <section id="startup-ai-work" aria-labelledby="selected-work-heading"
        className="studio-section scroll-mt-20 border-b border-[var(--surface-divider)] bg-white">
        <div className="studio-wrap">
          <p id="projects-title" className="studio-label">Selected work</p>
          <div className="mb-8 grid gap-5 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
            <h2 id="selected-work-heading" className="type-section-title text-balance">
              Different businesses. Different problems.
            </h2>
            <p className="type-body-lg max-w-[62ch] text-pretty">
              From early-stage products to operational platforms, each engagement has involved understanding a different business, its challenges and translating those into working software.
            </p>
          </div>
          <PortfolioProjects items={examples} />
        </div>
      </section>

      <Testimonials audience="clients" />
      <CorporateExperience />
      <Testimonials audience="colleagues" />
      <SiteCta compact surface="white" eyebrow="" title="Let’s talk about what you need to build." copy="" />
    </main>
  )
}
