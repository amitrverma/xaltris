import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { whatsAppHref } from '../lib/contact'

export default function MobileContact() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 47.999rem) and (min-height: 30rem)')
    const intro = document.querySelector('[data-contact-intro]')
    const update = () => {
      const pastIntro = intro ? intro.getBoundingClientRect().bottom <= 64 : window.scrollY > 320
      setVisible(mobile.matches && pastIntro)
    }
    const sync = () => {
      window.removeEventListener('scroll', update)
      if (mobile.matches) window.addEventListener('scroll', update, { passive: true })
      update()
    }
    sync()
    mobile.addEventListener('change', sync)
    return () => {
      mobile.removeEventListener('change', sync)
      window.removeEventListener('scroll', update)
    }
  }, [])

  if (!visible) return null
  return (
    <nav id="quick-contact" aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-[var(--surface-divider)] bg-[var(--surface-tint)] px-3 pt-2 text-sm font-semibold text-foreground shadow-[0_-6px_24px_#162f2a12] md:hidden">
      <a href={whatsAppHref} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center gap-2 rounded-md border border-[var(--brand-green)]">
        <MessageCircle size={18} aria-hidden="true" /> WhatsApp
      </a>
      <Link href="/contact" className="flex min-h-11 items-center justify-center gap-2 rounded-md bg-[var(--primary)] text-white">
        Talk to Amit <ArrowRight size={17} aria-hidden="true" />
      </Link>
    </nav>
  )
}
