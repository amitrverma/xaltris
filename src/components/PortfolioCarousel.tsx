"use client";

import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

type CaseStudy = {
  category: string;
  title: string;
  context: string;
  summary: string;
  outcome: string;
  tags: string[];
  id: string;
  websiteHref?: string;
};

export default function PortfolioCarousel({ items }: { items: CaseStudy[] }) {
  const railRef = useRef<HTMLDivElement>(null);

  function scrollByPage(direction: -1 | 1) {
    const rail = railRef.current;
    if (!rail) return;

    rail.scrollBy({
      left: direction * rail.clientWidth,
      behavior: "auto",
    });
  }

  return (
    <div>
      <div className="mb-5 hidden md:flex items-center justify-center gap-3 sm:justify-end">
        <button
          type="button"
          aria-label="Previous case studies"
          onClick={() => scrollByPage(-1)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d7ddd6] bg-white text-[#183a34] transition-all hover:-translate-y-0.5 hover:border-[#cc595a]/40 hover:bg-[#f7f2ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cc595a]/60"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2} />
        </button>
        <button
          type="button"
          aria-label="Next case studies"
          onClick={() => scrollByPage(1)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d7ddd6] bg-white text-[#183a34] transition-all hover:-translate-y-0.5 hover:border-[#cc595a]/40 hover:bg-[#f7f2ea] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cc595a]/60"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={2} />
        </button>
      </div>

      <div
        ref={railRef}
        className="relative flex flex-col md:flex-row md:snap-x md:snap-mandatory gap-4 md:overflow-x-auto scroll-px-3 scroll-smooth pb-3 [scrollbar-width:none] sm:mx-0 sm:gap-6 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((work) => (
          <article
            key={work.title}
            id={
              work.title === "Veltrix Global Connect"
                ? "operational-products"
                : work.id
            }
            className="flex md:min-h-[31rem] w-full shrink-0 snap-start flex-col rounded-lg border border-[#d7ddd6] bg-white p-5 shadow-[0_18px_45px_-36px_rgba(22,47,42,0.55)] md:w-[72%] md:p-6 lg:w-[calc((100%-1.5rem)/2)]"
          >
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="type-meta text-[#a53f43]">
                  {work.category}
                </p>
                <h3 className="type-subsection-title mt-3 text-[#162f2a]">
                  {work.title}
                </h3>
                <p className="type-body mt-1 font-semibold text-[#53675f]">
                  {work.context}
                </p>
              </div>
              <Sparkles
                className="mt-1 hidden h-6 w-6 shrink-0 md:block text-[#cc595a]"
                strokeWidth={1.8}
              />
            </div>

            <details className="group md:hidden">
              <summary className="mt-2 flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-semibold text-[#a53f43]">
                Project details<span className="sr-only"> for {work.title}</span> <span aria-hidden="true" className="text-2xl group-open:rotate-45">+</span>
              </summary>
              <ProjectDetails work={work} />
            </details>
            <div className="hidden grow flex-col md:flex">
              <ProjectDetails work={work} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function ProjectDetails({ work }: { work: CaseStudy }) {
  return (
    <>
      <p className="type-body mt-5 text-[#334c45]">
        {work.summary}
      </p>
      <p className="type-body mt-5 border-l border-[#d7ddd6] pl-4 text-[#53675f]">
        <strong className="block text-[var(--brand-ink)]">What changed</strong>{work.outcome}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {work.tags.map((tag) => (
          <span
            key={tag}
            className="type-meta rounded-full border border-[#d7ddd6] bg-[#f7f2ea] px-3 py-1 text-[#53675f]"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
        <Link
          href={`/case-studies/${work.id}`}
          aria-label={`Read case study for ${work.title}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#a53f43] bg-[#a53f43] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8f3438]"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
          Read case study
        </Link>
        {work.websiteHref ? (
          <Link
            href={work.websiteHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-md border border-[#d7ddd6] px-4 py-2 text-sm font-semibold text-[#334c45] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#a53f43] hover:text-[#a53f43]"
          >
            Visit website
          </Link>
        ) : null}
      </div>
    </>
  );
}
