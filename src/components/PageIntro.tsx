import type { ReactNode } from 'react'

export default function PageIntro({ id, eyebrow, children }: {
  id?: string
  eyebrow: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} className="studio-hero">
      <div className="studio-wrap">
        <p className="studio-label">{eyebrow}</p>
        {children}
      </div>
    </section>
  )
}
