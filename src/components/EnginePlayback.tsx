'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import styles from './EngineeringEngine.module.css'

function animateEngine(figure: HTMLElement) {
  const animations: Animation[] = []
  function cue(selector: string, delay: number, duration: number, frames: Keyframe[]) {
    figure.querySelectorAll(selector).forEach(element => {
      // Give every cue the same end time so resuming never restarts a completed step.
      const endDelay = 10130 - delay - duration
      animations.push(element.animate(frames, { delay, duration, endDelay, easing: 'ease-in-out' }))
    })
  }

  const pulse = (selector: string, delay: number, color = 'var(--brand-gold)') =>
    cue(selector, delay, 850, [{}, { color, scale: '1.12' }, {}])
  const arrow = (parent: string, delay: number) =>
    cue(parent + ' .' + styles.arrow, delay, 440, [{}, { color: 'var(--brand-gold)', scale: '1.15' }, {}])
  const trace = (selector: string, delay: number, duration: number) =>
    cue(selector, delay, duration, [
      { strokeDashoffset: '1', opacity: 1 },
      { strokeDashoffset: '0', opacity: 1, offset: 0.8 },
      { strokeDashoffset: '0', opacity: 0 },
    ])

  pulse('.' + styles.input + ' > svg:first-child', 0)
  pulse('.' + styles.person + ' > svg', 450)
  pulse('.' + styles.knowledge + ' > svg', 900, 'var(--brand-green)')
  arrow('.' + styles.input, 1350)

  // The first test sends the change back. Only the second test leads to deployment.
  const steps = figure.querySelectorAll('.' + styles.agents + ' li')
  const [analyse, design, build, test, deploy] = Array.from(steps, (_, index) =>
    '.' + styles.agents + ' li:nth-child(' + (index + 1) + ')')
  function step(selector: string, delay: number, retry = false) {
    cue(selector + ' > svg:first-child', delay, 920, [
      {},
      {
        scale: '1.1',
        background: retry ? '#fce2dd' : '#faefc7',
        boxShadow: '0 0 0 .32em ' + (retry ? '#fce2dd' : '#faefc7'),
        color: retry ? '#a43d36' : 'var(--brand-ink)',
      },
      {},
    ])
    if (!retry && selector !== deploy) arrow(selector, delay + 490)
  }
  step(analyse, 1550)
  step(design, 2250)
  step(build, 2950)
  step(test, 3650, true)
  trace('.' + styles.retry + ' .' + styles.trace, 4080, 940)
  step(build, 4730)
  step(test, 5430)
  step(deploy, 6130)
  arrow('.' + styles.output, 6620)
  pulse('.' + styles.output + ' > svg:nth-child(2)', 6850)

  cue('.' + styles.stem, 7350, 650, [
    { transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }, { transform: 'scaleY(1)', opacity: 0 },
  ])
  trace('.' + styles.feedback + ' .' + styles.trace + ':nth-child(2)', 7700, 1400)
  trace('.' + styles.feedback + ' .' + styles.trace + ':nth-child(4)', 8130, 490)
  trace('.' + styles.mobileFeedback + ' .' + styles.trace, 7650, 1200)
  pulse('.' + styles.foundation + ' > div:last-child svg', 8370, 'var(--brand-green)')
  pulse('.' + styles.foundation + ' > div:first-child svg', 8680, 'var(--brand-green)')
  cue('figcaption span', 9030, 1100, [{}, { backgroundColor: '#faefc7' }, {}])
  return animations
}

export default function EnginePlayback({ children }: { children: ReactNode }) {
  const figure = useRef<HTMLElement>(null)
  const timeline = useRef<Animation[]>([])
  const [state, setState] = useState<'idle' | 'playing' | 'paused' | 'finished'>('idle')

  useEffect(() => {
    const element = figure.current!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.4 || reduced.matches) return
      observer.disconnect()
      timeline.current = animateEngine(element)
      timeline.current.at(-1)!.onfinish = () => setState('finished')
      setState('playing')
    }, { threshold: 0.4 })
    function reset() {
      observer.disconnect()
      timeline.current.forEach(animation => animation.cancel())
      timeline.current = []
    }
    function update() {
      reset()
      setState('idle')
      if (!reduced.matches) observer.observe(element)
    }
    update()
    reduced.addEventListener('change', update)
    return () => {
      reduced.removeEventListener('change', update)
      reset()
    }
  }, [])

  function toggle() {
    for (const animation of timeline.current) {
      if (state === 'playing') animation.pause()
      else animation.play()
    }
    setState(state === 'playing' ? 'paused' : 'playing')
  }

  const Icon = state === 'playing' ? Pause : state === 'paused' ? Play : RotateCcw
  const action = state === 'playing' ? 'Pause' : state === 'paused' ? 'Resume' : 'Replay'
  return (
    <figure className={styles.engine} ref={figure}>
      {children}
      <div className={styles.stem} aria-hidden="true" />
      <figcaption>
        <span>Lessons from production improve the OS and Kit.</span>
        {state !== 'idle' && (
          <button type="button" onClick={toggle} title={action + ' animation'} aria-label={action + ' engineering engine animation'}>
            <Icon aria-hidden="true" size={16} />
          </button>
        )}
      </figcaption>
    </figure>
  )
}
