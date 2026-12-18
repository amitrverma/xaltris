import { curveBasis, line } from 'd3-shape'
import {
  ArrowRight, BookOpen, BriefcaseBusiness, CloudCheck, Compass, FileText,
  FlaskConical, Pencil, Rocket, Search, SquareTerminal, UserRoundCheck,
} from 'lucide-react'
import styles from './EngineeringEngine.module.css'
import EnginePlayback from './EnginePlayback'

const steps = [
  ['Analyse', Search],
  ['Design', Pencil],
  ['Build', SquareTerminal],
  ['Test', FlaskConical],
  ['Deploy', Rocket],
] as const

const route = line().curve(curveBasis)

function FlowLine({ points }: { points: [number, number][] }) {
  const d = route(points) ?? undefined
  return (
    <>
      <path d={d} />
      <path d={d} pathLength="1" className={styles.trace} />
    </>
  )
}

function AgentFlow() {
  return (
    <div className={styles.agents}>
      <h3>AI agents</h3>
      <ol role="list">
        {steps.map(([label, Icon], index) => (
          <li key={label}>
            <Icon aria-hidden="true" />
            {label}
            {index < steps.length - 1 && <ArrowRight aria-hidden="true" className={styles.arrow} />}
          </li>
        ))}
      </ol>
      <svg className={styles.retry} aria-hidden="true" viewBox="0 0 120 24" preserveAspectRatio="none">
        <FlowLine points={[[110, 2], [110, 20], [90, 20], [30, 20], [10, 20], [10, 3]]} />
        <path d="M4 10 L10 3 L16 10" />
      </svg>
      <p className="sr-only">If a test fails, the change goes back to Build.</p>
    </div>
  )
}

function ProductionFeedback() {
  // The output column is 14% wide. Its centre and the two foundation
  // centres are at 93%, 32% and 68% of the full diagram respectively.
  return (
    <svg className={styles.feedback} aria-hidden="true" viewBox="0 0 1000 54" preserveAspectRatio="none">
      <FlowLine points={[[930, 0], [930, 44], [890, 44], [360, 44], [320, 44], [320, 8]]} />
      <FlowLine points={[[715, 44], [680, 44], [680, 8]]} />
      {[320, 680].map(x => <path key={x} d={`M${x - 9} 16 l9 -10 9 10`} />)}
    </svg>
  )
}

export default function EngineeringEngine() {
  return (
    <section id="engineering-engine" className={`${styles.section} lg:mt-[5px]`} aria-labelledby="engine-title">
      <EnginePlayback>
        <div className={styles.person}>
          <UserRoundCheck aria-hidden="true" />
          <div>
            <h3>One engineer · Original Intelligence&nbsp;(OI)</h3>
            <p>Product decisions, engineering judgment and accountability</p>
          </div>
        </div>
        <div className={styles.knowledge}>
          <BookOpen aria-hidden="true" />
          <div>
            <h3>Project knowledge</h3>
            <p>Business goals, rules, constraints and prior decisions</p>
          </div>
        </div>
        <div className={styles.input}>
          <FileText aria-hidden="true" />
          <span>Software<br />requirement</span>
          <ArrowRight className={styles.arrow} aria-hidden="true" />
        </div>
        <AgentFlow />
        <div className={styles.output}>
          <ArrowRight className={styles.arrow} aria-hidden="true" />
          <CloudCheck aria-hidden="true" />
          <span>Software in<br />production</span>
          <svg className={styles.mobileFeedback} aria-hidden="true" viewBox="0 0 320 54" preserveAspectRatio="none">
            {[0, 1].map(side => (
              <g key={side} transform={side ? 'translate(320 0) scale(-1 1)' : undefined}>
                <FlowLine points={[[82, 50], [36, 50], [36, 30], [36, 7]]} />
                <path d="M30 14 L36 7 L42 14" />
              </g>
            ))}
          </svg>
        </div>
        <div className={styles.foundation}>
          <div>
            <Compass aria-hidden="true" />
            <div>
              <h3>Engineering OS</h3>
              <p>Two decades of engineering experience codified into standards and practices.</p>
            </div>
          </div>
          <div>
            <BriefcaseBusiness aria-hidden="true" />
            <div>
              <h3>Engineering Kit</h3>
              <p>Test harnesses, guardrails and evals that enforce those standards.</p>
            </div>
          </div>
        </div>
        <ProductionFeedback />
      </EnginePlayback>
      <h2 id="engine-title" className="font-display"><span>Xaltris</span> Engineering Engine</h2>
      <p>An AI-native, <span className="whitespace-nowrap">one-person</span> engineering team</p>
    </section>
  )
}
