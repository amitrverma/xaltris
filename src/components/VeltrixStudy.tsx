import { BookOpen, GitBranch, LockKeyhole, ShieldCheck } from 'lucide-react'
import styles from './VeltrixStudy.module.css'

function Artwork({ name }: { name: 'office' | 'agency' | 'brief' | 'profile' | 'messages' }) {
  const compact = name === 'profile' || name === 'messages'
  return (
    <svg aria-hidden="true" viewBox={compact ? '0 0 88 76' : '0 0 190 140'}>
      <use href={'/illustrations/veltrix.svg#' + name} />
    </svg>
  )
}

export default function HiringWorkflow({ labelledBy = 'workflow-title', compact }: { labelledBy?: string; compact?: boolean }) {
  return (
    <figure aria-labelledby={labelledBy} className={compact ? `${styles.figure} ${styles.compact}` : styles.figure}>
      <p className="sr-only">
        A verified employer submits a hiring brief. Once approved, the role is visible to eligible
        recruitment agencies. A verified agency can express interest. When the partnership is accepted,
        the employer and agency share candidate profiles and discuss them in a private workspace.
      </p>
      <div className={styles.diagram} aria-hidden="true">
        <div className={styles.role}>
          <Artwork name="office" />
          <strong>Employer</strong>
          <span>Verified organisation</span>
        </div>
        <div className={styles.arrow}>
          Submits a brief
          <svg viewBox="0 0 130 26" aria-hidden="true"><path d="M3 13H126m-9-9 9 9-9 9" /></svg>
        </div>
        <div className={`${styles.role} ${styles.brief}`}>
          <Artwork name="brief" />
          <strong>Approved role</strong>
          <span>Visible to eligible agencies</span>
        </div>
        <div className={`${styles.arrow} ${styles.interest}`}>
          Expresses interest
          <svg viewBox="0 0 130 26" aria-hidden="true"><path d="M127 13H4m9-9-9 9 9 9" /></svg>
        </div>
        <div className={`${styles.role} ${styles.agency}`}>
          <Artwork name="agency" />
          <strong>Recruitment agency</strong>
          <span>Verified organisation</span>
        </div>
        <svg className={styles.join} viewBox="0 0 950 68" preserveAspectRatio="none" aria-hidden="true">
          <path d="M109 8v12q0 15 15 15H460q15 0 15 15V62M841 8v12q0 15-15 15H490q-15 0-15 15M468 55l7 7 7-7" />
          <circle cx="109" cy="8" r="3" fill="currentColor" />
          <circle cx="841" cy="8" r="3" fill="currentColor" />
        </svg>
        <div className={styles.gate}><LockKeyhole size={20} aria-hidden="true" />Once the partnership is accepted</div>
        <div className={styles.room}>
          <Artwork name="profile" />
          <div>
            <strong>Private workspace</strong>
            <p>Partners share profiles and discuss candidates.</p>
          </div>
          <Artwork name="messages" />
        </div>
      </div>
      <figcaption className={styles.operations}>
        <b>Platform team</b>
        <span><ShieldCheck aria-hidden="true" />Verifies businesses</span>
        <span><GitBranch aria-hidden="true" />Approves hiring briefs</span>
        <span><BookOpen aria-hidden="true" />Tracks tasks and payments</span>
      </figcaption>
    </figure>
  )
}
