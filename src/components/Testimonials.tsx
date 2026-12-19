'use client'

import { useState } from 'react'
import { Linkedin, Quote } from 'lucide-react'
import CarouselControls, { carouselFrameClass } from './CarouselControls'
import content from './testimonials.json'

type Audience = 'clients' | 'colleagues'

export default function Testimonials({ audience }: { audience: Audience }) {
  const [index, setIndex] = useState(0)
  const entries = content.testimonials.filter(entry => entry.audience === audience)
  const count = entries.length
  if (!count) return null
  const slidesId = audience + '-testimonials'

  return (
    <section className="studio-section bg-[var(--surface-tint)] text-foreground" aria-labelledby={audience + '-heading'}>
      <div className="studio-wrap studio-split">
        <div>
          <p className="studio-label">{audience === 'clients' ? 'From Xaltris clients' : 'From former colleagues'}</p>
          <h2 className="type-section-title" id={audience + '-heading'}>
            {audience === 'clients' ? 'What it’s like to work with me.' : content.section_heading}
          </h2>
        </div>
        <div className="max-w-2xl">
          <div className={count > 1 ? carouselFrameClass : undefined} role="group"
            aria-roledescription={count > 1 ? 'carousel' : undefined} aria-labelledby={audience + '-heading'}>
            <Quote size={34} fill="currentColor" aria-hidden="true" className="mb-3 rotate-180 text-[var(--brand-gold)]" />
            <div id={slidesId} className="grid" aria-live="polite" aria-atomic="true">
              {entries.map(({ id, name, designation, organisation, linkedin_url, testimonial }, i) => (
                <figure key={id} className={`col-start-1 row-start-1 ${index === i ? '' : 'invisible'}`}>
                  <blockquote className="text-base leading-relaxed font-normal md:text-lg">“{testimonial}”</blockquote>
                  <figcaption className="mt-5 text-sm leading-relaxed">
                    <a className="inline-flex items-center gap-2 font-bold text-[var(--primary)] hover:underline focus-visible:underline"
                      href={linkedin_url} target="_blank" rel="noopener noreferrer">
                      {name}<span className="sr-only"> on LinkedIn (opens in a new tab)</span>
                      <Linkedin size={19} aria-hidden="true" className="rounded-sm bg-[#0a66c2] p-0.5 text-white" fill="currentColor" strokeWidth={0} />
                    </a>
                    <span className="block text-[var(--brand-muted)]">{designation}, {organisation}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            {count > 1 && (
              <CarouselControls itemName="testimonial" controls={slidesId}
                onMove={direction => setIndex(i => (i + direction + count) % count)} />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
