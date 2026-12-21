import { ArrowRight } from "lucide-react";
import Link from "next/link";

type SiteCtaProps = {
  id?: string;
  eyebrow?: string;
  title?: string;
  copy?: string;
  action?: string;
  compact?: boolean;
  surface?: "white" | "tint";
};

export default function SiteCta({
  id,
  eyebrow = "Start a conversation",
  title = "Let’s talk about your software.",
  copy = "Tell me what you’re trying to do and what’s getting in the way. I’ll let you know if I can help and where I’d start.",
  action = "Talk to Amit",
  compact = false,
  surface = "tint",
}: SiteCtaProps) {
  const spacing = compact ? "border-t border-[var(--surface-divider)] px-[6%] py-8" : "studio-section";
  const background = surface === "white" ? "bg-white" : "bg-[var(--surface-tint)]";

  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={`${spacing} ${background} text-foreground`}>
      <div className="studio-wrap">
        {eyebrow && <p className="studio-label">{eyebrow}</p>}
        <div className={compact ? "grid justify-items-start gap-4 sm:grid-cols-[1fr_auto] sm:items-center" : "grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end"}>
          <div>
            <h2 id={id ? `${id}-title` : undefined} className={compact ? "font-display text-2xl font-bold sm:text-3xl" : "type-section-title max-w-3xl text-foreground"}>{title}</h2>
            {copy && <p className="type-body-lg mt-5 max-w-3xl text-foreground">{copy}</p>}
          </div>
          <Link href="/contact" className="primary-cta inline-flex items-center justify-center gap-2 rounded-md border px-7 py-3.5 font-semibold transition hover:-translate-y-0.5">
            {action}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
