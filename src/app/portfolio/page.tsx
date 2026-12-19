import CorporateExperience from '@/components/CorporateExperience'
import PageIntro from '@/components/PageIntro'
import PortfolioProjects from '@/components/PortfolioProjects'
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
        <h1 className="font-display font-bold text-balance">Software I’ve built.</h1>
      </PageIntro>

      <section id="startup-ai-work" aria-labelledby="projects-title"
        className="studio-section scroll-mt-20 bg-[var(--surface-wash)]">
        <div className="studio-wrap">
          <h2 id="projects-title" className="studio-label">Selected work</h2>
          <PortfolioProjects items={examples} />
        </div>
      </section>

      <Testimonials audience="clients" />
      <CorporateExperience />
      <Testimonials audience="colleagues" />
    </main>
  )
}
