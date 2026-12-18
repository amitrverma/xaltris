import { ArrowRight, ArrowDown, Check, ClipboardList, FileSearch, Headphones, Monitor, RotateCcw, type LucideIcon } from 'lucide-react'
import type { ComponentType, ReactNode } from 'react'
import type { StudyId } from '@/lib/case-studies'
import HiringWorkflow from './VeltrixStudy'
import css from './StudyDiagrams.module.css'

type Picture = 'lab' | 'plan' | 'book' | 'chat' | 'ramen' | 'lens' | 'studio' | 'files' | 'calendar' | 'screen'

function Art({ name }: { name: Picture }) {
  return <svg aria-hidden="true" viewBox="0 0 120 90" className={css.art}><use href={'/illustrations/studies.svg#' + name} /></svg>
}

function Figure({ children, note }: { children: ReactNode, note?: string }) {
  return (
    <figure aria-labelledby="workflow-title" className={css.figure}>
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

function CloudLab() {
  return (
    <Figure note="After the exercise, the platform removes the lab resources and reports completion to the learning system.">
      <Sequence steps={[
        ['book', 'Lesson objective', 'The instructor sets a learning goal.'],
        ['plan', 'Generated lab', 'AI drafts the exercise, marking guide and resource plan.'],
        ['lens', 'Instructor review', 'The instructor checks and revises the plan.'],
        ['lab', 'Cloud session', 'The platform provisions approved resources.'],
      ]} />
    </Figure>
  )
}

function Coaching() {
  return (
    <Figure>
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

function Market() {
  return (
    <Figure note="An analyst can trace each signal back to the reviews behind it. Mentions alone cannot establish sales.">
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

function Tools() {
  const groups: [string, [LucideIcon, string, string][]][] = [
    ['Internal tools', [
      [Monitor, 'Momentum', 'Activity, time allocation and performance dashboards'],
      [ClipboardList, 'Flow', 'Task assignment, deadlines and quality checks'],
    ]],
    ['AI proofs of concept', [
      [FileSearch, 'Lexel', 'Product page compared with an approved reference'],
      [Headphones, 'LiveContext', 'Recorded call translated into suggested actions'],
    ]],
  ]
  return (
    <Figure>
      <div className={css.tools}>
        {groups.map(([label, tools]) => (
          <div key={label}>
            <h3>{label}</h3>
            {tools.map(([Icon, name, detail]) => (
              <div className={css.tool} key={name}>
                <Icon aria-hidden="true" />
                <div><strong>{name}</strong><p>{detail}</p></div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Figure>
  )
}

function Week() {
  return (
    <Figure note="Illustrative check-ins. A real reflection draws on the user’s own notes, effort and obstacles.">
      <div className={css.week}>
        <Art name="calendar" />
        <div>
          <strong>Daily check-ins</strong>
          <ol className={css.days}>
            {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((day, i) => (
              <li key={day}>{day}
                {i === 2 || i === 4
                  ? <span aria-label="Missed" role="img">–</span>
                  : <span aria-label="Completed" role="img"><Check aria-hidden="true" /></span>}
              </li>
            ))}
          </ol>
        </div>
        <ArrowRight className={css.arrow} aria-hidden="true" />
        <div className={css.reflection}>
          <b>Weekly reflection</b>
          <p>What got in the way on Wednesday and Friday?</p>
        </div>
      </div>
    </Figure>
  )
}

function Ledger() {
  return (
    <Figure>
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

function Timeline() {
  return (
    <Figure note="Illustrative three-hour window. Each block represents ten minutes. Both days include 60 minutes of email.">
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

function Enterprise() {
  return (
    <Figure note="A pattern across several enterprise implementations at Cordys, iNautix / BNY Mellon and Capita.">
      <Sequence steps={[
        ['files', 'Case workflow', 'Follow a case across teams and sites.'],
        ['lens', 'Quality checks', 'Select samples and review assessments.'],
        ['screen', 'Operational reporting', 'See delays, capacity and service risks.'],
      ]} />
      <div className={css.foundation}>
        <ArrowDown aria-hidden="true" /> Shared case history <span>·</span> Audit records <span>·</span> Performance measures
      </div>
    </Figure>
  )
}

export const diagrams: Record<StudyId, ComponentType> = {
  veltrix: HiringWorkflow,
  sarasai: CloudLab,
  stocai: Coaching,
  virtuoso: Market,
  ferox: Tools,
  neurocient: Week,
  catalyser: Ledger,
  panoptic: Timeline,
  'corporate-longitudinal': Enterprise,
}
