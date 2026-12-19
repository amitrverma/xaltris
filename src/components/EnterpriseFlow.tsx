'use client'

import { RotateCcw } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import styles from './CorporateExperience.module.css'

export default function EnterpriseFlow({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const flow = useRef<HTMLElement>(null)

  function replay() {
    const panel = flow.current
    if (!panel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    panel.removeAttribute('data-playing')
    // Restart the CSS animations without remounting any open disclosures.
    void panel.offsetWidth
    panel.setAttribute('data-playing', '')
  }

  useEffect(() => {
    const panel = flow.current
    if (!panel) return

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const clearAnimation = () => panel.removeAttribute('data-playing')
    motionPreference.addEventListener('change', clearAnimation)

    let observer: IntersectionObserver | undefined
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry?.isIntersecting) return
        replay()
        observer?.disconnect()
      }, { threshold: 0.16 })
      observer.observe(panel)
    }

    return () => {
      observer?.disconnect()
      motionPreference.removeEventListener('change', clearAnimation)
    }
  }, [])

  return (
    <section aria-labelledby="enterprise-operations" className="border-t border-[var(--surface-divider)] pt-10 lg:pt-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        {heading}
        <button type="button" onClick={replay} aria-controls="enterprise-lifecycle"
          className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[var(--surface-divider)] px-4 text-sm font-semibold hover:bg-white motion-reduce:hidden">
          <RotateCcw size={16} aria-hidden="true" /> Replay flow
        </button>
      </div>
      <figure ref={flow} id="enterprise-lifecycle" className={styles.flowShell}>
        {children}
      </figure>
    </section>
  )
}
