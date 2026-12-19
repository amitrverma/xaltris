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
      <div className="grid gap-2 md:gap-4">
        {faqs.map((faq, index) => (
          <details key={faq.question} className="group rounded-lg border border-[var(--surface-divider)] bg-white px-3 py-3 md:px-6 md:py-5 open:border-[var(--brand-coral)]/40">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-2 md:gap-5 rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-4">
              <span className="flex items-start gap-3 md:gap-4">
                <span aria-hidden="true" className="mt-0.5 hidden md:inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-[var(--surface-tint)] text-sm font-bold text-[var(--primary)]">{String(index + 1).padStart(2, '0')}</span>
                <span className="text-base font-semibold leading-6 md:text-xl md:font-normal md:leading-7 text-foreground">{faq.question}</span>
              </span>
              <span className="mt-1 text-2xl font-light leading-none text-[var(--brand-coral)] group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <div className="max-w-[80ch] space-y-4 md:pl-12 pr-2 pt-5 text-base leading-7 text-[var(--brand-muted)] sm:pr-8">
              {faq.answer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {faq.more && <Link className="studio-link" href={faq.more.href}>{faq.more.label} →</Link>}
            </div>
          </details>
        ))}
      </div>
    </>
  )
}
