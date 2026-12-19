import { Minus, Plus } from 'lucide-react'
import Link from 'next/link'
import { faqs } from '../content/faqs'
import JsonLd from './JsonLd'

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer.join(' '),
    },
  })),
}

export default function FaqSection() {
  return (
    <>
      <JsonLd data={faqStructuredData} />
      <div className="divide-y divide-[var(--surface-divider)] border-y border-[var(--surface-divider)]">
        {faqs.map((faq) => (
          <details key={faq.question} className="group">
            <summary className="flex min-h-12 cursor-pointer list-none items-start justify-between gap-4 py-4 text-left text-base leading-6 font-semibold text-foreground md:py-5 md:text-lg md:leading-7">
              <span>{faq.question}</span>
              <Plus className="mt-0.5 size-5 shrink-0 text-[var(--primary)] group-open:hidden" aria-hidden="true" />
              <Minus className="mt-0.5 hidden size-5 shrink-0 text-[var(--primary)] group-open:block" aria-hidden="true" />
            </summary>
            <div className="max-w-[68ch] space-y-4 pr-5 pb-5 text-base leading-7 text-[var(--brand-muted)] md:pb-6">
              {faq.answer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {faq.more && <Link className="studio-link" href={faq.more.href}>{faq.more.label} →</Link>}
            </div>
          </details>
        ))}
      </div>
    </>
  )
}
