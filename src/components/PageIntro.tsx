import type { ReactNode } from 'react'

export default function PageIntro({ id, eyebrow, variant = 'page', children }: {
  id?: string
  eyebrow: ReactNode
  variant?: 'page' | 'article'
  children: ReactNode
}) {
  return (
    <section id={id} className={variant === 'article' ? 'studio-hero article-intro' : 'studio-hero'}>
      <div className="studio-wrap">
        <p className="studio-label">{eyebrow}</p>
        {children}
      </div>
    </section>
  )
}
