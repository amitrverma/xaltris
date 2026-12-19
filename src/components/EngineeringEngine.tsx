import Image from 'next/image'
import { curveBasis, line } from 'd3-shape'
import {
  ArrowRight, BookOpen, BriefcaseBusiness, CloudCheck, Compass, FileText, Network,
} from 'lucide-react'
import { home } from '../content/homepage'
import styles from './EngineeringEngine.module.css'

const { engine } = home
const [knowledge, agents, os, kit] = engine.capabilities

const route = line().curve(curveBasis)

function FlowLine({ points }: { points: [number, number][] }) {
  return <path d={route(points) ?? undefined} />
}

// The two capability centres sit at 25% and 75% of the diagram width.
function Connections({ lower = false }) {
  return (
    <svg aria-hidden="true" className={styles.links} viewBox="0 0 1000 62" preserveAspectRatio="none">
      <g transform={lower ? 'translate(0 62) scale(1 -1)' : undefined}>
        {[false, true].map(right => (
          <g key={String(right)} transform={right ? 'translate(1000 0) scale(-1 1)' : undefined}>
            <FlowLine points={[[250, 0], [250, 31], [280, 31], [350, 31], [380, 31], [380, 58]]} />
            <path d="M 365 45 L 380 58 L 395 45" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export default function EngineeringEngine({ compactPrint = false }: { compactPrint?: boolean }) {
  return (
    <div className={compactPrint ? `${styles.section} ${styles.compactPrint}` : styles.section}>
      <figure className={styles.engine}>
        <div className={styles.upper}>
          <div className={styles.pair}>
            <div className={styles.capability}>
              <BookOpen aria-hidden="true" />
              <div>
                <h3>{knowledge[0]}</h3>
                <p>{knowledge[1]}</p>
              </div>
            </div>
            <div className={styles.capability}>
              <Image className={styles.portrait} src="/profile-assets/amit-verma.webp" alt="" width={128} height={160} />
              <div>
                <h3>Original Intelligence</h3>
                <strong>Amit Verma</strong>
                <p>{engine.judgment}</p>
              </div>
            </div>
          </div>
          <Connections />
        </div>
        <div className={styles.middle}>
          <div className={styles.input}>
            <FileText aria-hidden="true" />
            <span className={styles.full}>Business requirement</span>
            <span className={styles.short}>Your brief</span>
            <ArrowRight className={styles.arrow} aria-hidden="true" />
          </div>
          <div className={styles.agents}>
            <Network aria-hidden="true" />
            <div>
              <h3>{agents[0]}</h3>
              <p>{agents[1]}</p>
            </div>
          </div>
          <div className={styles.output}>
            <CloudCheck aria-hidden="true" />
            <span className={styles.full}>Production-ready software</span>
            <span className={styles.short}>Ready to launch</span>
            <ArrowRight className={styles.arrow} aria-hidden="true" />
          </div>
        </div>
        <Connections lower />
        <div className={styles.pair}>
          {([[os, Compass], [kit, BriefcaseBusiness]] as const).map(([copy, Icon]) => (
            <div key={copy[0]} className={styles.capability}>
              <Icon aria-hidden="true" />
              <div>
                <h3>{copy[0]}</h3>
                <p>{copy[1]}</p>
              </div>
            </div>
          ))}
        </div>
        <figcaption>{engine.feedback}</figcaption>
      </figure>
    </div>
  )
}
