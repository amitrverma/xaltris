'use client'

import { useState } from 'react'
import ContentCard from '@/components/ContentCard'
import {
  BriefcaseBusiness, ClipboardCheck, ClipboardList, Database, LayoutGrid,
  MousePointer2, Plug, Receipt, Server, ShieldCheck, Workflow,
} from 'lucide-react'
import { perspectives, requirement } from '@/content/ai-oi'

const perspectiveIcons = {
  Business: BriefcaseBusiness,
  Product: LayoutGrid,
  UX: MousePointer2,
  Architecture: Workflow,
  Data: Database,
  Integration: Plug,
  Security: ShieldCheck,
  Quality: ClipboardCheck,
  Operations: Server,
  Commercial: Receipt,
}

export function Perspectives() {
  const [current, select] = useState(0)
  const item = perspectives[current]
  return (
    <ContentCard>
      <h3 className="type-card-title">OI in action</h3>
      <div className="mt-4 flex items-start gap-3 rounded-lg border border-[var(--surface-divider)] bg-[var(--surface-tint)] p-3 sm:p-4">
        <ClipboardList aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-[var(--primary)]" strokeWidth={1.7} />
        <div>
          <p className="type-small">A seemingly simple business requirement</p>
          <h4 className="mt-1 text-lg font-bold leading-snug">{requirement}</h4>
        </div>
      </div>
      <p className="type-body mt-4">Choose a perspective to see which other decisions it affects.</p>
      <dl className="mt-4 grid gap-x-6 sm:grid-cols-2">
        {perspectives.map(({ name, question, effect }, index) => {
          const Icon = perspectiveIcons[name]
          const selected = current === index
          return (
            <div key={name} data-related={item.related.some(i => i === index)}
              className="relative border-t border-[var(--surface-divider)] py-3 data-[related=true]:bg-[var(--surface-tint)]">
              <dt>
                <button aria-pressed={selected} aria-controls={'effect-' + index} aria-describedby={'question-' + index} onClick={() => select(index)}
                  className="flex cursor-pointer items-center gap-2 font-semibold after:absolute after:inset-0 hover:underline aria-pressed:text-[var(--primary)] aria-pressed:underline">
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-[var(--primary)]" strokeWidth={1.7} />
                  {name}
                </button>
              </dt>
              <dd id={'question-' + index} className="type-body mt-1">{question}</dd>
              <dd aria-live="polite" aria-atomic="true" id={'effect-' + index}>
                {selected && (
                  <div className="mt-3 border-l-2 border-[var(--brand-gold)] pl-3">
                    <strong>{item.related.map(i => perspectives[i].name).join(' + ')}</strong>
                    <p className="type-body mt-1">{effect}</p>
                  </div>
                )}
              </dd>
            </div>
          )
        })}
      </dl>
    </ContentCard>
  )
}
