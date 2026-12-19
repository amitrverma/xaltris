import { ArrowRight } from "lucide-react";
import Link from "next/link";

type SiteCtaProps = {
  eyebrow?: string;
  title?: string;
  copy?: string;
  action?: string;
  compact?: boolean;
};

export default function SiteCta({
  eyebrow = "Start a conversation",
  title = "Let’s talk about your software.",
  copy = "Tell me what you’re trying to do and what’s getting in the way. I’ll let you know if I can help and where I’d start.",
  action = "Talk to Amit",
  compact = false,
}: SiteCtaProps) {
  return (
    <section className={compact ? "border-t border-[var(--surface-divider)] bg-white px-[6%] py-8 text-foreground" : "bg-[var(--surface-tint)] studio-section text-foreground"}>
      <div className="studio-wrap">
        {eyebrow && <p className="studio-label">{eyebrow}</p>}
        <div className={compact ? "grid justify-items-start gap-4 sm:grid-cols-[1fr_auto] sm:items-center" : "grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end"}>
          <div>
            <h2 className={compact ? "font-display text-2xl font-bold sm:text-3xl" : "type-section-title max-w-3xl text-foreground"}>{title}</h2>
            {copy && <p className="type-body-lg mt-5 max-w-3xl text-foreground">{copy}</p>}
          </div>
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-md border border-[var(--primary)] bg-[var(--primary)] px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[var(--primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]">
            {action}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
