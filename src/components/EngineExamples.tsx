'use client'

import Image from 'next/image'
import { useState } from 'react'
import { curveBasis, line } from 'd3-shape'
import {
  BookOpen, BriefcaseBusiness, Check, Compass, RefreshCw, SquareTerminal, UserRoundCheck,
} from 'lucide-react'
import { stories } from './engineStories'
import styles from './EngineExamples.module.css'

const retry = line().curve(curveBasis)([[1, 96], [32, 96], [32, 80], [32, 20], [32, 4], [2, 4]])

export default function EngineExamples() {
  const [index, select] = useState(0)
  const story = stories[index]

  const rows = [
    [BookOpen, 'Project knowledge', story.context, styles.context],
    [Compass, 'Xaltris Engineering OS', story.risk, styles.method],
    [UserRoundCheck, 'My decision · OI', story.decision, styles.decision],
  ] as const

  return (
    <section id="examples" className={styles.examples} aria-labelledby="examples-title">
      <p className="studio-label">The Xaltris Engineering Engine in action</p>
      <h2 id="examples-title" className="type-section-title mb-6">Business requirements to robust software.</h2>
      <div role="group" aria-label="Choose an example" className={styles.picker}>
        {stories.map(({ id, topic }, i) => (
          <button key={id} type="button" aria-pressed={index === i}
            aria-controls="engine-story" onClick={() => select(i)}>{topic}</button>
        ))}
      </div>
      <article id="engine-story" aria-labelledby="story-title">
        <div className={styles.scene}>
          <h3 id="story-title" aria-live="polite" className="font-display">{story.title}</h3>
          <Image key={story.id} src={`/engine-examples/${story.id}.webp`} alt={story.alt}
            width={1560} height={520} sizes="(max-width: 800px) 94vw, 760px" unoptimized />
          <p className={styles.question}>{story.question}</p>
          <p className="mx-auto mt-4 max-w-md text-pretty"><strong>What’s at stake</strong> · {story.stakes}</p>
        </div>
        <div className={styles.chart}>
          {rows.map(([Icon, label, text, color]) => (
            <div className={color} key={label}>
              <Icon aria-hidden="true" />
              <div><h4>{label}</h4><p>{text}</p></div>
            </div>
          ))}
          <div className={styles.agents}>
            <SquareTerminal aria-hidden="true" />
            <div><h4>What the AI agents built</h4><p>{story.build}</p></div>
          </div>
          <div className={styles.kit}>
            <BriefcaseBusiness aria-hidden="true" />
            <div>
              <h4>Xaltris Engineering Kit</h4>
              <ul>
                {story.checks.map(([action, result]) => (
                  <li key={action}><Check aria-hidden="true" /><span>{action} → <strong>{result}</strong></span></li>
                ))}
              </ul>
            </div>
          </div>
          <aside className={styles.retry} aria-label="Failed tests return to AI agents">
            <svg aria-hidden="true" viewBox="0 0 64 100" preserveAspectRatio="none">
              <path d={retry ?? undefined} />
              <path d="M11 1 L2 4 L11 7" />
            </svg>
            <span>If a test fails</span>
          </aside>
        </div>
        <p className={styles.release}><Check aria-hidden="true" />I reviewed the test results before release.</p>
        <p className={styles.lesson}><RefreshCw aria-hidden="true" /><span><strong>Reusable lesson</strong> · {story.lesson}</span></p>
      </article>
    </section>
  )
}
