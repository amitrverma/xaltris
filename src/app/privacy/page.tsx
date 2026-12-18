import { pages } from '@/lib/pages'
import { createPageMetadata } from "../../lib/site-metadata";

export const metadata = createPageMetadata(pages.privacy);

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#f7f2ea] px-4 py-20 text-foreground sm:px-8 sm:py-24">
      <section className="mx-auto max-w-3xl rounded-lg border border-[#d7ddd6] bg-white p-8 shadow-[0_18px_45px_-36px_rgba(22,47,42,0.55)] sm:p-10">
        <h1 className="type-section-title">
          Privacy Policy
        </h1>
        <p className="type-meta mt-3 text-[#53675f]">
          Updated 18 December 2026
        </p>

        <div className="type-body mt-8 space-y-6 text-[#53675f]">
          <p>
            When you contact Xaltris Technologies, I use your name, email address and message to respond to your enquiry and discuss the work. The contact form sends your message by email through Gmail. Please leave out passwords and confidential records.
          </p>
          <p>
            The website uses Google Analytics and, when configured, PostHog to understand which pages people visit. These services may use cookies or browser storage and process information such as the page address, referring site, browser and device. The standalone profile also records which links visitors select through Google Analytics.
          </p>
          <p>
            You can limit cookies and clear saved site data in your browser settings. If you follow a link to WhatsApp or LinkedIn, that service handles your activity under its own privacy policy.
          </p>
          <p>
            I do not sell personal information. I keep correspondence as needed to respond, deliver agreed work and meet legal obligations.
          </p>
          <p>
            For privacy requests, contact{" "}
            <a
              href="mailto:hello@xaltris.com"
              className="font-semibold text-[#a53f43] underline underline-offset-2 transition-colors hover:text-[#8f3438]"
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
