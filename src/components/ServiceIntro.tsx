import { ArrowDown, ArrowRight } from 'lucide-react'
import Link from 'next/link'

import PageIntro from './PageIntro'

type ServiceIntroProps = {
  eyebrow: string
  title: string
  titleAccent: string
  description: string
  contactLabel: string
  detailHref: `#${string}`
  detailLabel: string
}

export default function ServiceIntro({
  eyebrow,
  title,
  titleAccent,
  description,
  contactLabel,
  detailHref,
  detailLabel,
}: ServiceIntroProps) {
  return (
    <PageIntro eyebrow={eyebrow}>
      <div className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        <h1 className="font-display font-bold text-foreground">
          {title}{' '}
          <span className="block text-[var(--primary)]">{titleAccent}</span>
        </h1>
        <div className="border-t border-[var(--surface-divider)] pt-5 lg:pt-6">
          <p className="type-lead max-w-2xl text-foreground">{description}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact"
              className="primary-cta inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-5 py-3 font-semibold transition-colors"
            >
              {contactLabel}
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
            <a
              href={detailHref}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[var(--surface-divider)] bg-white px-5 py-3 font-semibold text-foreground transition hover:bg-[var(--surface-tint)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              {detailLabel}
              <ArrowDown className="size-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </PageIntro>
  )
}
