import Image from 'next/image'
import { curveBasis, line } from 'd3-shape'
import {
  ArrowRight, BookOpen, BriefcaseBusiness, CloudCheck, Compass, FileText, Network,
} from 'lucide-react'
import { home } from '../content/homepage'
import styles from './EngineeringEngine.module.css'

const { engine } = home
const icons = [BookOpen, Network, Compass, BriefcaseBusiness]
const capabilities = engine.capabilities.map(([title, detail], index) => ({
  title, detail, Icon: icons[index],
}))

function Capabilities({ row }: { row: 0 | 1 }) {
  return (
    <div className={styles.pair}>
      {capabilities.slice(row * 2, row * 2 + 2).map(({ Icon, title, detail }) => (
        <div key={title} className={styles.capability}>
          <Icon aria-hidden="true" />
          <div>
            <h3>{title}</h3>
            <p>{detail}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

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
            <FlowLine points={[[380, 62], [380, 31], [350, 31], [280, 31], [250, 31], [250, 0]]} />
          </g>
        ))}
      </g>
    </svg>
  )
}

export default function EngineeringEngine() {
  return (
    <div className={styles.section}>
      <figure className={styles.engine}>
        <div className={styles.middle}>
          <div className={styles.input}>
            <FileText aria-hidden="true" />
            <span className={styles.full}>Business requirement</span>
            <span className={styles.short}>Your brief</span>
            <ArrowRight className={styles.arrow} aria-hidden="true" />
          </div>
          <div className={styles.person}>
            <Image src="/profile-assets/amit-verma.webp" alt="" width={128} height={160} />
            <div>
              <h3>Amit Verma</h3>
              <strong>Original Intelligence (OI)</strong>
              <p>{engine.judgment}</p>
            </div>
          </div>
          <div className={styles.output}>
            <CloudCheck aria-hidden="true" />
            <span className={styles.full}>Production-ready software</span>
            <span className={styles.short}>Ready to launch</span>
            <ArrowRight className={styles.arrow} aria-hidden="true" />
            <svg className={styles.feedback} viewBox="0 0 240 36" preserveAspectRatio="none" aria-hidden="true">
              <FlowLine points={[[145, 0], [145, 19], [125, 19], [6, 19]]} />
              <path d="M20 8 L6 19 L20 30" />
            </svg>
          </div>
        </div>
        <div className={styles.upper}>
          <Capabilities row={0} />
          <Connections />
        </div>
        <Connections lower />
        <Capabilities row={1} />
        <figcaption>{engine.feedback}</figcaption>
      </figure>
    </div>
  )
}
