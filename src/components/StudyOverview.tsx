import { overviews } from '@/content/study-overviews'
import type { Project } from '@/lib/products'
import { diagrams } from './StudyDiagrams'
import styles from './StudyOverview.module.css'

export default function StudyOverview({ project }: { project: Project }) {
  const copy = overviews[project.id]
  const Diagram = diagrams[project.id]
  return (
    <div className={styles.study}>
      <header>
        <div className="studio-wrap">
          <p className="studio-label">{project.kind} · {project.category}</p>
          <h1>{project.title}</h1>
          <p className="type-lead mt-4 max-w-[76ch]">{copy.intro}</p>
        </div>
      </header>
      <section className="bg-[var(--surface-tint)]">
        <div className="studio-wrap">
          <p className="studio-label">{copy.label}</p>
          <h2 id="workflow-title">{copy.heading}</h2>
          <Diagram />
        </div>
      </section>
      <section>
        <div className="studio-wrap">
          <p className="studio-label">Engineering decisions</p>
          <h2>{copy.engineering}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {copy.decisions.map(([Icon, title, description]) => (
              <div key={title} className="border-t border-[var(--surface-divider)] pt-4">
                <Icon className="text-[var(--primary)]" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold">{title}</h3>
                <p className="mt-2">{description}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 border-t border-[var(--surface-divider)] pt-4 text-sm leading-loose">
            <strong className="mr-4">Built with</strong> {copy.stack}
          </p>
        </div>
      </section>
      <section className="bg-[var(--surface-tint)]">
        <div className="studio-wrap">
          <p className="studio-label">What changed</p>
          <h2>{copy.result}</h2>
          <p className="type-body-lg mt-4 max-w-[78ch]">{copy.outcome}</p>
        </div>
      </section>
    </div>
  )
}
