import { pages } from '@/lib/pages'
import { createPageMetadata } from "../../lib/site-metadata";

export const metadata = createPageMetadata(pages.terms);

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[var(--surface-tint)] px-4 py-20 text-foreground sm:px-8 sm:py-24">
      <section className="mx-auto max-w-3xl rounded-lg border border-[var(--surface-divider)] bg-white p-8 shadow-[0_18px_45px_-36px_rgba(22,47,42,0.55)] sm:p-10">
        <h1 className="type-section-title">
          Terms of Use
        </h1>
        <p className="type-meta mt-3 text-[var(--brand-muted)]">
          Effective date: February 7, 2026
        </p>

        <div className="type-body mt-8 space-y-6 text-[var(--brand-muted)]">
          <p>
            By using this site, you agree to use it lawfully and not interfere
            with service availability, security, or integrity.
          </p>
          <p>
            Content on this site is provided for informational purposes and may
            be updated without notice. Unauthorized reuse of proprietary
            materials is prohibited.
          </p>
          <p>
            Questions about these terms can be sent to{" "}
            <a
              href="mailto:hello@xaltris.com"
              className="font-semibold text-[var(--primary)] underline underline-offset-2 transition-colors hover:text-[var(--primary-hover)]"
            >
              hello@xaltris.com
            </a>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
