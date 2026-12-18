import {
  BriefcaseBusiness, Gauge, MessagesSquare, ShieldCheck, UserRoundCheck,
} from 'lucide-react'
import { home } from '../content/homepage'
import styles from './DeliveryBenefits.module.css'

const icons = [UserRoundCheck, MessagesSquare, Gauge, BriefcaseBusiness, ShieldCheck]
const { benefits } = home

const step = 2 * Math.PI / benefits.length
const edge = (radius: number) => `${-radius * Math.sin(step)} ${-radius * Math.cos(step)}`
// Each clockwise edge has a circular tab. Reverse the same arc on the
// neighbouring edge so the two pieces share a single seam.
const piece = `M0 0 L0 -96 A25 25 0 1 0 0 -126 L0 -202
  A202 202 0 0 0 ${edge(202)} L${edge(126)}
  A25 25 0 1 1 ${edge(96)} Z`

function Puzzle() {
  return (
    <svg className={styles.wheel} viewBox="-240 -240 480 480" aria-hidden="true">
      {benefits.map(({ title }, index) => {
        const Icon = icons[index]
        const angle = index * 360 / benefits.length
        return (
          <g key={title} transform={`rotate(${angle})`}>
            <g className={styles.piece}>
              <path d={piece} stroke="white" strokeWidth="6" strokeLinejoin="round" />
              <g transform={`translate(-85 -117) rotate(${-angle})`}>
                <Icon x={-28} y={-28} size={56} strokeWidth={1.65} color="white" fill="none" />
              </g>
            </g>
          </g>
        )
      })}
    </svg>
  )
}

export default function DeliveryBenefits() {
  return (
    <div className={styles.section}>
      <div className={styles.layout}>
        <div className={styles.figure}>
          <Puzzle />
        </div>
        {benefits.map(({ title, description }) => (
          <div className={styles.caption} key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
