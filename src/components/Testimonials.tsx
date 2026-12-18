'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, Linkedin, Quote } from 'lucide-react'
import content from './testimonials.json'

type Audience = 'clients' | 'colleagues'

const control = 'absolute top-1/2 -translate-y-1/2 grid size-10 sm:size-11 cursor-pointer place-items-center rounded-full border border-[var(--brand-sage)] text-foreground hover:bg-[var(--brand-cream)] hover:text-[var(--primary)]'

export default function Testimonials({ audience }: { audience: Audience }) {
  const [index, setIndex] = useState(0)
  const entries = content.testimonials.filter(entry => entry.audience === audience)
  const count = entries.length
  if (!count) return null

  return (
    <section className="studio-section bg-white text-foreground" aria-labelledby={audience + '-heading'}>
      <div className="studio-wrap studio-split">
        <div>
          <p className="studio-label">{audience === 'clients' ? 'From Xaltris clients' : 'From former colleagues'}</p>
          <h2 className="type-section-title" id={audience + '-heading'}>
            {audience === 'clients' ? 'What it’s like to work with me.' : content.section_heading}
          </h2>
        </div>
        <div className="max-w-2xl">
          <div className={count > 1 ? 'relative -mx-4 px-11 sm:-mx-6 sm:px-14 lg:-mx-12 lg:px-16' : ''}>
            <Quote size={34} fill="currentColor" aria-hidden="true" className="mb-3 rotate-180 text-[var(--brand-gold)]" />
            <div className="grid" aria-live="polite" aria-atomic="true">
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
              <>
                <button type="button" className={`${control} left-0`} aria-label="Previous testimonial"
                  onClick={() => setIndex(i => (i + count - 1) % count)}>
                  <ArrowLeft size={20} aria-hidden="true" />
                </button>
                <button type="button" className={`${control} right-0`} aria-label="Next testimonial"
                  onClick={() => setIndex(i => (i + 1) % count)}>
                  <ArrowRight size={20} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
