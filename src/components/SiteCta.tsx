import { ArrowRight } from "lucide-react";
import Link from "next/link";

type SiteCtaProps = {
  eyebrow?: string;
  title?: string;
  copy?: string;
  action?: string;
};

export default function SiteCta({
  eyebrow = "Start a conversation",
  title = "Let’s talk about your software.",
  copy = "Tell me what you’re trying to do and what’s getting in the way. I’ll let you know if I can help and where I’d start.",
  action = "Talk to Amit",
}: SiteCtaProps) {
  return (
    <section className="bg-[var(--brand-cream)] studio-section text-foreground">
      <div className="studio-wrap">
        <p className="studio-label">{eyebrow}</p>
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="type-section-title max-w-3xl text-foreground">{title}</h2>
            <p className="type-body-lg mt-5 max-w-3xl text-foreground">{copy}</p>
          </div>
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-md border border-[#a53f43] bg-[#a53f43] px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#8f3438] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]">
            {action}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
