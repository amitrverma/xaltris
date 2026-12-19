import { Building2, Handshake, UserRound } from 'lucide-react'
import { home } from '../content/homepage'

export default function DeliveryBenefits() {
  return (
    <div className="min-w-0">
      <div aria-hidden="true" className="mb-4 flex items-center gap-3 rounded-lg border border-[var(--brand-sage)] bg-white px-4 py-3 text-foreground sm:px-5">
        <Building2 className="size-6 shrink-0" strokeWidth={1.7} />
        <span className="h-px flex-1 bg-[var(--brand-sage)]" />
        <Handshake className="size-6 shrink-0 text-[var(--primary)]" strokeWidth={1.7} />
        <span className="h-px flex-1 bg-[var(--brand-sage)]" />
        <UserRound className="size-6 shrink-0" strokeWidth={1.7} />
      </div>
      <ul role="list" className="grid gap-x-6 sm:grid-cols-2">
        {home.benefits.map(({ title, description }) => (
          <li key={title} className="border-t border-[var(--brand-sage)] py-3.5 last:border-b sm:last:col-span-2">
            <h3 className="text-base font-bold leading-snug">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed sm:text-[0.9375rem]">{description}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
