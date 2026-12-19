import { BadgeCheck, Building2, Compass, Handshake, MessagesSquare, ShieldCheck, Sparkle, UserRound, Zap } from 'lucide-react'
import { home } from '../content/homepage'

const benefitIcons = [BadgeCheck, MessagesSquare, Zap, Compass, ShieldCheck]

export default function DeliveryBenefits() {
  return (
    <div className="min-w-0">
      <div aria-hidden="true" className="mb-5 rounded-xl border border-[var(--surface-divider)] bg-linear-to-br from-[var(--surface-paper)] to-[var(--surface-wash)] px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-md items-center">
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-[var(--surface-divider)] bg-white text-foreground">
            <Building2 className="size-6" strokeWidth={1.7} />
          </span>
          <span className="flex-1 border-t border-dashed border-[var(--brand-gold)]" />
          <div className="relative grid size-[4.75rem] shrink-0 place-items-center rounded-full border border-dashed border-[var(--brand-gold)]">
            <span className="grid size-14 place-items-center rounded-full bg-[var(--primary)] text-white">
              <Handshake className="size-7" strokeWidth={1.7} />
            </span>
            <Sparkle className="absolute -top-0.5 right-1 size-3 fill-[var(--brand-gold)] text-[var(--brand-gold)]" />
            <Sparkle className="absolute bottom-1 left-0.5 size-2.5 fill-[var(--brand-gold)] text-[var(--brand-gold)]" />
          </div>
          <span className="flex-1 border-t border-dashed border-[var(--brand-gold)]" />
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-[var(--surface-divider)] bg-white text-foreground">
            <UserRound className="size-6" strokeWidth={1.7} />
          </span>
        </div>
      </div>
      <ul role="list" className="grid gap-x-6 sm:grid-cols-2">
        {home.benefits.map(({ title, description }, index) => {
          const Icon = benefitIcons[index]
          const isLast = index === home.benefits.length - 1
          const rowStyle = isLast
            ? 'mt-2 border-l-2 border-[var(--primary)] bg-[var(--surface-tint)] px-3.5 sm:col-span-2'
            : 'border-t border-[var(--surface-divider)]'
          const iconStyle = index % 2 === 0
            ? 'bg-[var(--surface-wash)] text-[var(--primary)]'
            : 'bg-[var(--brand-sage)] text-foreground'

          return (
            <li key={title} className={`py-3.5 ${rowStyle}`}>
              <h3 className="flex items-center gap-2.5 text-base font-bold leading-snug">
                <span className={`grid size-8 shrink-0 place-items-center rounded-md ${iconStyle}`}>
                  <Icon aria-hidden="true" className="size-[1.125rem]" strokeWidth={1.8} />
                </span>
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed sm:text-[0.9375rem]">{description}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
