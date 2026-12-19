import type { ReactNode } from 'react'

export default function ContentCard({ children }: { children: ReactNode }) {
  return (
    <article className="studio-content-card rounded-xl border border-[var(--surface-divider)] bg-transparent p-7 sm:p-8">
      {children}
    </article>
  )
}
