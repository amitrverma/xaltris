import { Compass, MessagesSquare, ShieldCheck, Zap } from 'lucide-react'
import Link from 'next/link'
import { home } from '../content/homepage'

const benefitIcons = [ShieldCheck, Compass, MessagesSquare, Zap]

export default function DeliveryBenefits() {
  const { title, intro, items, link } = home.benefits

  return (
    <div className="mt-8 border-t border-[var(--surface-divider)] pt-6 md:mt-10 md:pt-8">
      <h3 className="type-section-title">{title}</h3>
      <p className="type-body mt-3 max-w-[75ch]">{intro}</p>
      <ul role="list" className="mt-5 grid gap-x-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ title, description }, index) => {
          const Icon = benefitIcons[index]

          return (
            <li key={title} className="min-w-0 border-b border-[var(--surface-divider)] py-4 lg:border-b-0 lg:border-l lg:py-1 lg:pl-5 lg:first:border-l-0 lg:first:pl-0">
              <span className="mb-3 grid size-10 place-items-center rounded-lg border border-[var(--surface-divider)] bg-[var(--surface-paper)] text-foreground">
                <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
              </span>
              <h4 className="font-bold leading-snug lg:min-h-11">{title}</h4>
              <p className="type-body mt-2 max-w-[64ch]">{description}</p>
            </li>
          )
        })}
      </ul>
      <Link className="studio-link" href={link.href}>{link.label}<span aria-hidden="true"> →</span></Link>
    </div>
  )
}
