import { ArrowRight, ArrowDown, RotateCcw } from 'lucide-react'
import type { ComponentType, ReactNode } from 'react'
import type { StudyId } from '@/lib/case-studies'
import HiringWorkflow from './VeltrixStudy'
import css from './StudyDiagrams.module.css'

type Picture = 'lab' | 'plan' | 'book' | 'chat' | 'ramen' | 'lens' | 'studio' | 'files' | 'calendar' | 'screen'

function Art({ name }: { name: Picture }) {
  return <svg aria-hidden="true" viewBox="0 0 120 90" className={css.art}><use href={'/illustrations/studies.svg#' + name} /></svg>
}

type DiagramProps = { labelledBy?: string; compact?: boolean }

function Figure({ children, note, labelledBy = 'workflow-title', compact }: DiagramProps & { children: ReactNode, note?: string }) {
  return (
    <figure aria-labelledby={labelledBy} className={compact ? `${css.figure} ${css.compact}` : css.figure}>
      {children}
      {note && <figcaption>{note}</figcaption>}
    </figure>
  )
}

type Step = [Picture, string, string]
function Sequence({ steps }: { steps: Step[] }) {
  return (
    <ol className={css.sequence}>
      {steps.map(([picture, title, description]) => (
        <li key={title}>
          <Art name={picture} />
          <strong>{title}</strong>
          <p>{description}</p>
          <ArrowRight className={css.arrow} aria-hidden="true" />
        </li>
      ))}
    </ol>
  )
}

function CloudLab(props: DiagramProps) {
  return (
    <Figure {...props} note="After the exercise, the platform removes the lab resources and reports completion to the learning system.">
      <Sequence steps={[
        ['book', 'Lesson objective', 'The instructor sets a learning goal.'],
        ['plan', 'Generated lab', 'AI drafts the exercise, marking guide and resource plan.'],
        ['lens', 'Instructor review', 'The instructor checks and revises the plan.'],
        ['lab', 'Cloud session', 'The platform provisions approved resources.'],
      ]} />
    </Figure>
  )
}

function Coaching(props: DiagramProps) {
  return (
    <Figure {...props}>
      <Sequence steps={[
        ['book', 'Learn', 'Choose a course and work through a guided exercise.'],
        ['chat', 'Apply', 'Discuss a workplace situation with the AI assistant.'],
        ['plan', 'Reflect', 'Record what happened and revisit the original goal.'],
      ]} />
      <div className={css.returnPath}>
        <RotateCcw aria-hidden="true" /> Course progress and earlier reflections inform the next session.
      </div>
    </Figure>
  )
}

function Market(props: DiagramProps) {
  return (
    <Figure {...props} note="An analyst can trace each signal back to the reviews behind it. Mentions alone cannot establish sales.">
      <div className={css.market}>
        <div><Art name="ramen" /><strong>Ramen</strong><p>Dish across the selected market</p></div>
        <ArrowRight className={css.arrow} aria-hidden="true" />
        <div><Art name="lens" /><strong>Diner reviews</strong><p>Match dish names and read each comment in context.</p></div>
        <div className={css.branches}>
          <p><b>Mentions</b>How often does it come up?</p>
          <p><b>Share</b>How much of the conversation is about it?</p>
          <p><b>Coverage</b>How many restaurants account for the mentions?</p>
        </div>
      </div>
    </Figure>
  )
}

function Ledger(props: DiagramProps) {
  return (
    <Figure {...props}>
      <div className={css.hub}>
        <Art name="studio" />
        <div><strong>Shared financial records</strong><p>Budgets · Invoices · Payments · Contractor ledgers</p></div>
      </div>
      <div className={css.outputs}>
        <div><b>Project manager</b><p>How much of the budget remains?</p></div>
        <div><b>Accountant</b><p>Which contractor invoices have we paid across sites?</p></div>
        <div><b>Studio owner</b><p>What margin remains after salaries and overheads?</p></div>
      </div>
    </Figure>
  )
}

function Timeline(props: DiagramProps) {
  return (
    <Figure {...props} note="Illustrative three-hour window. Each block represents ten minutes. Both days include 60 minutes of email.">
      <div className={css.timeline}>
        <Art name="screen" />
        <div>
          {[[0,1,2,3,4,5], [0,3,5,9,13,16]].map((visits, i) => (
            <div key={i} className={css.row}>
              <b>{i === 0 ? 'Monday · One continuous session' : 'Tuesday · Six separate visits'}</b>
              <div className={css.blocks} aria-hidden="true">
                {Array.from({length:18}, (_, j) => <span key={j} className={visits.includes(j) ? css.email : undefined} />)}
              </div>
            </div>
          ))}
          <div className={css.legend}><span>Inbox</span><span>Other activity</span></div>
        </div>
      </div>
    </Figure>
  )
}

function Enterprise(props: DiagramProps) {
  return (
    <Figure {...props} note="The Capita products could run independently or together.">
      <Sequence steps={[
        ['files', 'WorkWatch', 'Route work by skill and priority.'],
        ['screen', 'Exion', 'See volumes, productivity and utilisation.'],
        ['lens', 'iQAT', 'Sample cases and review assessments.'],
      ]} />
      <div className={css.foundation}>
        <ArrowDown aria-hidden="true" /> DigiScore brings workforce and operational reporting together.
      </div>
    </Figure>
  )
}

export const diagrams: Record<StudyId, ComponentType<DiagramProps>> = {
  veltrix: HiringWorkflow,
  sarasai: CloudLab,
  stocai: Coaching,
  virtuoso: Market,
  catalyser: Ledger,
  panoptic: Timeline,
  'corporate-longitudinal': Enterprise,
}
