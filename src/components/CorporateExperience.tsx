import {
  ChartNoAxesColumnIncreasing, ClipboardCheck, Cloud, Globe, GraduationCap, LayoutDashboard,
  ListOrdered, Monitor, Plus, ReceiptText, ShieldCheck, Smartphone, UsersRound, type LucideIcon,
} from 'lucide-react'
import corporate from '@/content/case-studies/corporate-longitudinal.json'
import EnterpriseFlow from './EnterpriseFlow'
import styles from './CorporateExperience.module.css'

const [operations, domains] = corporate.sections
const products = operations.examples?.filter(example => 'phase' in example) ?? []
const applicationGroups = domains.examples?.filter(example => 'domain' in example) ?? []

const phaseIcons: Partial<Record<string, LucideIcon>> = {
  Allocate: ListOrdered,
  Monitor: ChartNoAxesColumnIncreasing,
  Review: ClipboardCheck,
  Understand: LayoutDashboard,
}

const domainIcons: Partial<Record<string, LucideIcon>> = {
  people: UsersRound,
  finance: ReceiptText,
  security: ShieldCheck,
  learning: GraduationCap,
}

const platforms = [
  { title: 'Web', Icon: Globe },
  { title: 'iOS & Android', Icon: Smartphone },
  { title: 'Windows', Icon: Monitor },
  { title: 'Azure', Icon: Cloud },
]

const metricSplit = [
  { count: 4, label: 'Operations products' },
  { count: 12, label: 'Business applications' },
]

function ProductIllustration({ phase }: { phase: string }) {
  return (
    <div className={styles.illustration} aria-hidden="true">
      {phase === 'Allocate' && (
        <div className={styles.queue}>
          {[1, 2, 3].map(row => <span key={row}><i /><b /></span>)}
        </div>
      )}
      {phase === 'Monitor' && (
        <div className={styles.bars}>
          {[35, 65, 49, 86, 72].map(height => <span key={height} style={{ height: `${height}%` }} />)}
        </div>
      )}
      {phase === 'Review' && (
        <div className={styles.review}>
          {[1, 2, 3].map(row => <span key={row}><i>✓</i><b /></span>)}
        </div>
      )}
      {phase === 'Understand' && (
        <div className={styles.reports}>
          {[1, 2, 3, 4].map(tile => <span key={tile}><b /><i /></span>)}
        </div>
      )}
    </div>
  )
}

export default function CorporateExperience() {
  return (
    <section id="featured-foundation" aria-labelledby="corporate-title"
      className="studio-section scroll-mt-20 bg-[var(--surface-tint)]">
      <div className="studio-wrap space-y-10 lg:space-y-14">
        <div>
          <p className="studio-label">Prior corporate experience</p>
          <div className="grid items-center gap-7 lg:grid-cols-[1.45fr_0.85fr] lg:gap-12">
            <div>
              <h2 id="corporate-title" className="type-section-title max-w-[20ch] text-pretty">{corporate.title}.</h2>
              <p id="corporate-systems" className="type-body-lg mt-5 max-w-[62ch] scroll-mt-24">{corporate.portfolioIntro}</p>
            </div>
            <div className="border-t border-[var(--surface-divider)] pt-6 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-1">
              <dl className="grid grid-cols-[auto_1fr] items-center gap-4 lg:grid-cols-1 lg:gap-2">
                <dt className="order-2 max-w-52 text-base font-semibold">Enterprise software solutions built at Capita</dt>
                <dd className="order-1 font-display text-[clamp(4.25rem,11vw,9rem)] font-bold leading-none tracking-tight text-[var(--primary)]">16</dd>
              </dl>
              <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                {metricSplit.map(({ count, label }) => (
                  <div key={label} className="flex items-center gap-2">
                    <dt className="order-2 type-small">{label}</dt><dd className="order-1 text-xl font-bold">{count}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <EnterpriseFlow heading={
          <div>
            <h3 id="enterprise-operations" className="type-subsection-title">{operations.heading}</h3>
            <p className="type-body mt-3 max-w-[68ch]">Four products giving operations leaders visibility across the operational lifecycle, from work allocation to quality and performance reporting.</p>
          </div>
        }>
          <div className={styles.flow}>
            {products.map(({ title, phase, summary, copy }) => {
              const Icon = phaseIcons[phase]
              return (
                <article key={title} className={styles.product}>
                  <p className={styles.phase}>
                    {Icon && <Icon className={styles.phaseIcon} size={18} aria-hidden="true" />}
                    {phase}
                  </p>
                  <ProductIllustration phase={phase} />
                  <h4 className="type-card-title">{title}</h4>
                  <p className="type-small mb-4 mt-2">{summary}</p>
                  <details className="group mt-auto border-t border-[var(--surface-divider)]">
                    <summary className={`${styles.trigger} text-sm font-semibold`} aria-label={`How it helped (${title})`}>
                      How it helped <Plus size={16} aria-hidden="true" className={styles.plus} />
                    </summary>
                    <p className="type-small pb-1">{copy}</p>
                  </details>
                </article>
              )
            })}
          </div>
          <figcaption className="flex flex-wrap justify-between gap-x-5 gap-y-1 border-t border-[var(--surface-divider)] px-5 py-3 text-xs text-[var(--brand-muted)]">
            <span>Products could be deployed independently or used together.</span>
            <span>Conceptual product illustrations</span>
          </figcaption>
        </EnterpriseFlow>

        <section aria-labelledby="enterprise-applications" className="border-t border-[var(--surface-divider)] pt-10 lg:pt-12">
          <h3 id="enterprise-applications" className="type-subsection-title">Beyond the operations floor</h3>
          <p className="type-body mt-3 max-w-[68ch]">12 additional applications brought recurring business processes out of spreadsheets, email and manual follow-ups into software.</p>
          <div className="mt-6 grid items-start gap-x-9 md:grid-cols-2">
            {applicationGroups.map(({ title, displayTitle, topics, domain, copy }) => {
              const Icon = domainIcons[domain]
              return (
                <details key={title} className="group self-stretch border-t border-[var(--surface-divider)]">
                  <summary className={`${styles.trigger} py-4`}>
                    <span className="flex min-w-0 items-center gap-3 sm:gap-4">
                      {Icon && (
                        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg border border-[var(--surface-divider)] bg-white text-[var(--primary)] sm:size-11">
                          <Icon size={19} />
                        </span>
                      )}
                      <span className="min-w-0">
                        <span className="block text-base font-bold">{displayTitle}</span>
                        <span className="type-small mt-1 block text-[var(--brand-muted)]">{topics}</span>
                      </span>
                    </span>
                    <Plus size={16} aria-hidden="true" className={styles.plus} />
                  </summary>
                  <p className="type-body pb-5 pl-12 sm:pl-[3.75rem]">{copy}</p>
                </details>
              )
            })}
          </div>
        </section>

        <section aria-labelledby="enterprise-platforms" className="rounded-xl border border-[var(--surface-divider)] bg-white p-5 sm:p-8 lg:grid lg:grid-cols-[0.9fr_1.5fr] lg:items-center lg:gap-8">
          <div>
            <h3 id="enterprise-platforms" className="type-subsection-title">Platforms &amp; integration</h3>
            <p className="type-body mt-3">From on-premises hosting to Azure cloud.</p>
          </div>
          <div className="mt-5 lg:mt-0">
            <ul role="list" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {platforms.map(({ title, Icon }) => (
                <li key={title} className="flex flex-col items-center justify-center gap-2 rounded-md border border-[var(--surface-divider)] px-2 py-4 text-center text-sm font-semibold">
                  <Icon size={21} aria-hidden="true" /> {title}
                </li>
              ))}
            </ul>
            <p className="type-small mt-3 text-[var(--brand-muted)]">Workflow automation · Business intelligence · Enterprise integrations · Device scripting</p>
          </div>
        </section>
      </div>
    </section>
  )
}
