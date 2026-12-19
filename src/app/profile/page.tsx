import { ArrowDown, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import EngineeringEngine from '@/components/EngineeringEngine'
import PageIntro from '@/components/PageIntro'
import { pages } from '@/lib/pages'
import { createPageMetadata } from '@/lib/site-metadata'
import { profile } from './profile-document'
import styles from './profile.module.css'

const profileDownload = '/profile-assets/xaltris-profile.pdf'

export const metadata = createPageMetadata(pages.profile)

export default function ProfilePage() {
  return (
    <main className={`${styles.profile} bg-white text-foreground`}>
      <PageIntro eyebrow={profile.eyebrow}>
        <div className={`${styles.intro} grid items-center gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,0.42fr)] md:gap-12 lg:gap-16`}>
          <div>
            <h1 className="max-w-4xl font-display font-bold text-balance">
              {profile.title}{' '}<em>{profile.titleAccent}</em>
            </h1>
            <p className="type-lead mt-5 mb-6 max-w-[63ch]">{profile.intro}</p>
            <ProfileActions />
          </div>
          <Image
            className={`${styles.portrait} h-auto w-36 rounded-t-full rounded-b-sm md:mx-auto md:w-full md:max-w-[14rem] lg:max-w-[15.5rem]`}
            src="/profile-assets/amit-verma.webp"
            alt="Portrait of Amit Verma"
            width={640}
            height={800}
            sizes="(min-width: 1024px) 248px, (min-width: 768px) 224px, 144px"
            priority
          />
        </div>
      </PageIntro>

      <section id="ways-to-work" aria-labelledby="profile-method-title" className="studio-section scroll-mt-20 bg-white">
        <div className="studio-wrap">
          <div className={`${styles.method} grid items-start gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12`}>
            <div>
              <p className="studio-label">{profile.method.eyebrow}</p>
              <h2 id="profile-method-title" className="type-section-title max-w-lg text-balance">{profile.method.title}</h2>
            </div>
            <div className={`${styles.methodCopy} max-w-[68ch] space-y-4`}>
              {profile.method.paragraphs.map(paragraph => <p className="type-body-lg" key={paragraph}>{paragraph}</p>)}
              <p className="type-small text-[var(--brand-muted)]">{profile.method.support}</p>
            </div>
          </div>
          <div className={`${styles.diagram} mx-auto mt-9 max-w-[49rem] sm:mt-12`}>
            <p className="mb-4 text-center">
              <Link className="font-semibold underline decoration-[var(--brand-gold)] underline-offset-4 hover:decoration-current" href="/#engineering-engine">
                Xaltris Engineering Engine
              </Link>
            </p>
            <EngineeringEngine compactPrint />
          </div>
        </div>
      </section>

      <section id="work" aria-labelledby="profile-work-title" className="studio-section scroll-mt-20 bg-[var(--surface-tint)]">
        <div className="studio-wrap">
          <h2 id="profile-work-title" className="type-section-title">Software I’ve built.</h2>
          <ul role="list" className={`${styles.projects} mt-6 grid border-y border-[var(--surface-divider)] sm:mt-8`}>
            {profile.projects.map(({ name, category, copy, href }) => (
              <li key={href} className="flex min-w-0 flex-col items-start py-6 lg:px-7 lg:py-8 lg:first:pl-0 lg:last:pr-0">
                <p className="type-meta font-bold text-[var(--primary)]">{category}</p>
                <h3 className={`${styles.projectTitle} mt-3 font-display text-2xl font-bold leading-tight sm:text-3xl`}>{name}</h3>
                <p className="type-body mt-3 mb-4">{copy}</p>
                <Link className="mt-auto inline-flex min-h-8 items-center gap-1.5 text-sm font-semibold underline decoration-[var(--brand-gold)] underline-offset-4 hover:decoration-current" href={href} aria-label={`View project: ${name}`}>
                  View project <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" aria-labelledby="profile-contact-title" className={`${styles.contact} scroll-mt-20 bg-white px-[6%] py-8`}>
        <div className="studio-wrap grid items-center gap-4 lg:grid-cols-[1fr_auto]">
          <h2 id="profile-contact-title" className="font-display text-2xl font-bold sm:text-3xl">Let’s talk about your software.</h2>
          <ProfileActions />
          <div className={styles.printContact}>
            <a href="mailto:hello@xaltris.com">hello@xaltris.com</a>
            <Link href="/contact">xaltris.com/contact</Link>
            <Link href="/profile">xaltris.com/profile</Link>
          </div>
        </div>
      </section>
    </main>
  )
}

function ProfileActions() {
  return (
    <div className={`${styles.actions} flex flex-col gap-3 sm:flex-row sm:flex-wrap`}>
      <Link href="/contact" className="primary-cta inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-5 py-3 font-semibold transition-colors">
        Talk to Amit <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
      </Link>
      <a href={profileDownload} download="Xaltris-Profile.pdf" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[var(--surface-divider)] bg-white px-5 py-3 font-semibold text-foreground transition-colors hover:bg-[var(--surface-tint)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]">
        Download profile (PDF) <ArrowDown className="size-4 shrink-0" aria-hidden="true" />
      </a>
    </div>
  )
}
