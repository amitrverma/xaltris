'use client'

import { limits, parseEnquiry } from '../../lib/enquiry'
import PageIntro from '@/components/PageIntro'
import { useState } from 'react'
import { Download, Mail, MessageCircle, Phone, Send } from 'lucide-react'
import { contactPhoneE164, contactPhoneDisplay, whatsAppHref } from '../../lib/contact'

const contactEmail = 'hello@xaltris.com'
const companyProfileHref = '/profile-assets/xaltris-profile.pdf'
const contactChannels = [
  { label: 'WhatsApp', detail: 'Fastest for a quick first conversation.', value: 'Start a chat', href: whatsAppHref, Icon: MessageCircle, external: true },
  { label: 'Email', detail: 'Best for a detailed brief, context, or documents.', value: contactEmail, href: `mailto:${contactEmail}?subject=Project%20conversation%20with%20Xaltris`, Icon: Mail },
  { label: 'Call', detail: 'Useful when the problem is easier to talk through.', value: contactPhoneDisplay, href: `tel:${contactPhoneE164}`, Icon: Phone },
]

function ProfileDownload() {
  return (
    <a href={companyProfileHref} download className="inline-flex min-h-11 items-center gap-2 font-semibold text-foreground underline decoration-[var(--brand-gold)] underline-offset-4 hover:decoration-current md:mt-7">
      <Download className="size-4 shrink-0" aria-hidden="true" />Download company profile
    </a>
  )
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'sent' | 'error' | 'invalid'>('idle')

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [event.target.name]: event.target.value })
    if (status !== 'idle') setStatus('idle')
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'loading') return
    const enquiry = parseEnquiry(form)
    if (!enquiry) return setStatus('invalid')
    setStatus('loading')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enquiry),
      })

      if (response.status === 400 || response.status === 413) return setStatus('invalid')
      if (!response.ok) throw new Error('Contact request failed')
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <main className="contact-page bg-white text-foreground">
      <PageIntro eyebrow="Contact">
        <div className="grid gap-5 md:gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-stretch lg:gap-16">
          <div className="lg:flex lg:flex-col">
            <h1 className="font-display font-bold max-w-4xl text-foreground">Let’s talk about your software.</h1>
            <nav aria-label="Contact options" className="mt-4 grid grid-cols-3 gap-2 md:hidden">
              {contactChannels.map(({ label, href, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-[var(--surface-divider)] bg-white px-2 text-sm font-semibold text-foreground hover:bg-[var(--surface-tint)]"
                >
                  {label}
                </a>
              ))}
            </nav>
            <div className="hidden md:block"><ProfileDownload /></div>
          </div>
          <form data-ph-no-capture="" aria-label="Send me a message" onSubmit={handleSubmit} className="rounded-xl bg-white p-4 text-foreground border border-[var(--surface-divider)] sm:p-8 lg:flex lg:flex-col lg:p-5">
            <h2 className="mb-3 font-display text-2xl font-bold md:hidden">Send me a message</h2>
            <div className="grid gap-3 min-[375px]:grid-cols-2 md:gap-5">
              <label className="block"><span className="text-sm font-semibold">Name</span><input type="text" name="name" maxLength={limits.name} readOnly={status === 'loading'} value={form.name} onChange={handleChange} required autoComplete="name" placeholder="Your name" className="mt-1 min-h-11 w-full rounded-md border border-[var(--surface-divider)] bg-[var(--surface-tint)] px-2.5 py-2 outline-none transition focus:border-[var(--brand-coral)] focus:ring-2 focus:ring-[var(--brand-coral)]/25 md:mt-2 md:px-4 md:py-3 lg:mt-1 lg:py-2" /></label>
              <label className="block"><span className="text-sm font-semibold">Email</span><input type="email" name="email" maxLength={limits.email} readOnly={status === 'loading'} value={form.email} onChange={handleChange} required autoComplete="email" placeholder="you@site.com" className="mt-1 min-h-11 w-full rounded-md border border-[var(--surface-divider)] bg-[var(--surface-tint)] px-2.5 py-2 outline-none transition focus:border-[var(--brand-coral)] focus:ring-2 focus:ring-[var(--brand-coral)]/25 md:mt-2 md:px-4 md:py-3 lg:mt-1 lg:py-2" /></label>
            </div>
            <label className="mt-3 block md:mt-5 lg:mt-3 lg:flex lg:flex-1 lg:flex-col"><span className="text-sm font-semibold">What do you need help with?</span><textarea name="message" maxLength={limits.message} readOnly={status === 'loading'} value={form.message} onChange={handleChange} required rows={3} placeholder="What do you want to build or change? Who is it for?" className="mt-1 block w-full rounded-md border border-[var(--surface-divider)] bg-[var(--surface-tint)] px-4 py-3 outline-none transition focus:border-[var(--brand-coral)] focus:ring-2 focus:ring-[var(--brand-coral)]/25 md:mt-2 lg:mt-1 lg:flex-1 lg:py-2" /></label>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-3">
              <button type="submit" disabled={status === 'loading'} className="primary-cta inline-flex shrink-0 items-center justify-center gap-2 rounded-md px-6 py-3 font-semibold transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-65 lg:py-2"><Send className="h-4 w-4" />{status === 'loading' ? 'Sending…' : 'Send message'}</button>
              <div aria-live="polite" className="text-sm font-semibold">
                {status === 'idle' && <p className="font-normal text-[var(--brand-muted)]">Please leave out passwords and private records.</p>}
                {status === 'invalid' && <p className="text-[var(--primary)]">Enter your name, a valid email address and a message.</p>}
                {status === 'sent' && <p className="text-[#315348]">Message sent. I will reply by email.</p>}
                {status === 'error' && <p className="text-[var(--primary)]">That did not send. Email {contactEmail} directly.</p>}
              </div>
            </div>
          </form>
        </div>
      </PageIntro>

      <section className="studio-section bg-white">
        <div className="studio-wrap">
          <div className="md:hidden"><ProfileDownload /></div>
          <h2 className="type-kicker hidden text-[var(--primary)] md:block">Choose a channel</h2>

          <div className="mt-6 hidden grid-cols-3 gap-5 md:grid">
            {contactChannels.map(({ label, detail, value, href, Icon, external }) => (
              <a key={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="group flex min-h-[16rem] flex-col justify-between gap-3 rounded-xl border border-[var(--surface-divider)] bg-white p-6 shadow-[0_18px_45px_-38px_rgba(22,47,42,0.55)] transition-all hover:-translate-y-1 hover:border-[var(--brand-coral)]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-coral)]/50">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-[var(--surface-tint)] text-[#315348]"><Icon className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" /></span>
                <span><span className="type-card-title block">{label}</span><span className="type-body mt-3 block text-[var(--brand-muted)]">{detail}</span></span>
                <span className="inline-flex items-center justify-between gap-2 border-t border-[var(--surface-divider)] pt-5 text-sm font-semibold text-[var(--primary)]"><span>{value}</span><Send className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
