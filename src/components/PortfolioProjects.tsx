'use client'

import { ArrowDownRight, ArrowUpRight, CheckCircle2, Plus, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import type { Project } from '@/lib/products'

type PortfolioProject = Pick<Project, 'id' | 'title' | 'category' | 'kind' | 'summary' | 'outcome' | 'engineering' | 'websiteHref'> & {
  stack: string
  illustration: ReactNode
  illustrationLabel: string
}

const headingAnchors: Partial<Record<Project['id'], string>> = {
  veltrix: 'operational-products',
  panoptic: 'independent-products',
}

function replayDiagram(id: string) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const figure = document.getElementById(`${id}-visual`)?.querySelector('figure')
  if (!figure) return
  figure.getAnimations().forEach(animation => animation.cancel())
  figure.animate([{ opacity: 0.4, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }], {
    duration: 480,
    easing: 'ease-out',
  })
}

export default function PortfolioProjects({ items }: { items: PortfolioProject[] }) {
  const tabs = useRef<HTMLDivElement>(null)
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    let frame: number | undefined
    function syncLocation() {
      if (frame !== undefined) cancelAnimationFrame(frame)
      const fragment = window.location.hash.slice(1)
      const project = items.find(item => item.id === fragment || headingAnchors[item.id] === fragment)
      if (project) {
        setActiveId(project.id)
        frame = requestAnimationFrame(() => {
          tabs.current?.closest('section')?.scrollIntoView({ block: 'start', behavior: 'instant' })
        })
      } else {
        setActiveId(current => current ?? items[0].id)
      }
    }

    syncLocation()
    window.addEventListener('hashchange', syncLocation)
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', syncLocation)
    }
  }, [items])

  useEffect(() => {
    const strip = tabs.current
    const selected = strip?.querySelector('[aria-selected="true"]')
    if (!strip || !selected) return

    const revealSelectedTab = () => {
      if (strip.scrollWidth <= strip.clientWidth) return
      const viewport = strip.getBoundingClientRect()
      const tab = selected.getBoundingClientRect()
      if (tab.left < viewport.left + 1 || tab.right > viewport.right - 1) {
        strip.scrollBy({ left: tab.left - viewport.left - 2, behavior: 'instant' })
      }
    }

    revealSelectedTab()
    const observer = new ResizeObserver(revealSelectedTab)
    observer.observe(strip)
    return () => observer.disconnect()
  }, [activeId])

  function select(index: number) {
    const id = items[index].id
    setActiveId(id)
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(window.history.state, '', `#${id}`)
    }
  }

  function onTabKey(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    let next = index
    switch (event.key) {
      case 'ArrowRight': next = (index + 1) % items.length; break
      case 'ArrowLeft': next = (index + items.length - 1) % items.length; break
      case 'Home': next = 0; break
      case 'End': next = items.length - 1; break
      case ' ': break
      default: return
    }
    event.preventDefault()
    select(next)
    document.getElementById(`project-tab-${items[next].id}`)?.focus({ preventScroll: true })
  }

  const ready = activeId !== null

  return (
    <>
      <div ref={tabs} role={ready ? 'tablist' : undefined} aria-labelledby={ready ? 'projects-title' : undefined}
        className="project-tabs mb-3 flex gap-2 overflow-x-auto overscroll-x-contain p-0.5 md:mb-5 md:grid md:grid-cols-3 md:overflow-visible md:p-0 xl:grid-cols-6">
        {items.map(({ id, title, category }, index) => (
          <a key={id} id={`project-tab-${id}`} href={`#${id}`} role={ready ? 'tab' : undefined}
            aria-selected={ready ? activeId === id : undefined} aria-controls={ready ? id : undefined}
            tabIndex={ready && activeId !== id ? -1 : 0}
            onClick={event => {
              if (!ready || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
              event.preventDefault()
              select(index)
            }}
            onKeyDown={ready ? event => onTabKey(event, index) : undefined}
            className="relative flex min-h-20 min-w-0 flex-col justify-center rounded-md border border-[var(--surface-divider)] bg-white px-3 py-2.5 text-left aria-selected:border-[var(--primary)] aria-selected:ring-1 aria-selected:ring-[var(--primary)] motion-safe:transition-colors hover:bg-[var(--surface-tint)] max-md:w-[min(12rem,65%)] max-md:shrink-0">
            <span className="pr-3 text-sm font-bold leading-snug">{title}</span>
            <span className="mt-1 text-xs leading-snug text-[var(--brand-muted)]">{category}</span>
            {activeId === id && <ArrowDownRight size={15} aria-hidden="true" className="absolute right-2 top-2 text-[var(--primary)]" />}
          </a>
        ))}
      </div>

      <div id="portfolio-panels" className="space-y-5">
        {items.map(project => (
          <article key={project.id} id={project.id} role={ready ? 'tabpanel' : undefined}
            aria-labelledby={ready ? `project-tab-${project.id}` : undefined} tabIndex={ready && activeId === project.id ? 0 : undefined}
            hidden={ready && activeId !== project.id}
            className="min-w-0 scroll-mt-24 rounded-xl border border-[var(--surface-divider)] bg-white p-4 sm:p-6 lg:p-8">
            <div className="grid min-w-0 items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-9">
              <div>
                <p className="studio-label">{project.kind}</p>
                <h3 id={headingAnchors[project.id]} className="type-section-title scroll-mt-24 text-pretty">{project.title}</h3>
                <p className="type-body mt-4 max-w-[55ch]">{project.summary}</p>
                <div className="project-outcome mt-5 rounded-lg border border-[var(--surface-divider)] bg-[var(--surface-tint)] p-4">
                  <p className="type-meta flex items-center gap-2 text-[var(--primary)]">
                    <CheckCircle2 size={16} aria-hidden="true" /> Business outcome
                  </p>
                  <p className="type-body mt-2 font-semibold">{project.outcome}</p>
                </div>
                {project.websiteHref && (
                  <a href={project.websiteHref} target="_blank" rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-11 items-center gap-1 font-semibold underline underline-offset-4">
                    Visit website<span className="sr-only"> for {project.title}</span><ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>

              <div id={`${project.id}-visual`} className="min-w-0 rounded-lg border border-[var(--surface-divider)] bg-[var(--surface-tint)] p-3 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <h4 id={`${project.id}-diagram-label`} className="text-sm font-semibold">{project.illustrationLabel}</h4>
                  {ready && (
                    <button type="button" aria-label={`Replay illustration for ${project.title}`} onClick={() => replayDiagram(project.id)}
                      className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-md px-2 text-xs font-semibold text-[var(--primary)] hover:bg-white motion-reduce:hidden">
                      <RotateCcw size={14} aria-hidden="true" /> Replay
                    </button>
                  )}
                </div>
                {project.illustration}
              </div>
            </div>

            <details className="group mt-6 border-t border-[var(--surface-divider)]">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-sm py-3 text-sm font-bold">
                Engineering &amp; technology <Plus size={18} aria-hidden="true" className="shrink-0 text-[var(--primary)] group-open:rotate-45" />
              </summary>
              <dl className="grid gap-5 pb-2 md:grid-cols-2">
                <div>
                  <dt className="font-semibold">Engineering</dt>
                  <dd className="type-body mt-2">{project.engineering}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Technology</dt>
                  <dd className="mt-2">
                    <ul role="list" className="flex flex-wrap gap-2">
                      {project.stack.split(' · ').map(technology => (
                        <li key={technology} className="rounded-md border border-[var(--surface-divider)] bg-[var(--surface-tint)] px-2.5 py-1 text-sm">{technology}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </details>
          </article>
        ))}
      </div>
    </>
  )
}
