"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import MobileContact from "./MobileContact";
import { mainPages } from "../lib/navigation";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname() ?? "";
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const dismiss = () => setIsOpen(false);
    const outside = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) dismiss();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dismiss();
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    desktop.addEventListener("change", dismiss);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      desktop.removeEventListener("change", dismiss);
    };
  }, [isOpen]);

  function isCurrent(href: string) {
    return pathname === href ||
      (href === "/blog" && pathname.startsWith("/blog/")) ||
      (href === "/portfolio" && pathname.startsWith("/case-studies/"));
  }

  return (
    <>
      <header ref={header} className="fixed top-0 z-50 w-full border-b border-white/12 site-header px-4 text-white transition-colors duration-300 sm:px-8">
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between">
          {/* Logo + Brand */}
          <Link
            href="/"
            aria-label="Xaltris home"
            onClick={() => setIsOpen(false)}
            className="group flex items-center"
          >
            <Image
              src="/logo.png"
              alt="Xaltris logo"
              width={176}
              height={80}
              className="h-12 w-auto transition-transform group-hover:scale-[1.03] sm:h-14"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 rounded-full border border-white/12 p-1 text-sm font-semibold md:flex">
            {mainPages.map(({ name, href }) => {
              const isActive = isCurrent(href);
              return (
                <Link
                  key={name}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 transition-all duration-200 ${
                    isActive
                      ? "bg-white text-foreground shadow-[0_10px_26px_-18px_rgba(0,0,0,0.55)]"
                      : "text-white hover:underline hover:underline-offset-4"
                  }`}
                >
                  {name}
                </Link>
              );
            })}
          </nav>

          <button
            ref={toggle}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            aria-controls={isOpen ? "mobile-navigation" : undefined}
            className="grid size-11 place-items-center rounded-full transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 md:hidden"
          >
            {isOpen ? (
              <X size={26} className="text-white" />
            ) : (
              <Menu size={26} className="text-white" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <nav id="mobile-navigation" aria-label="Main" className="mx-auto max-h-[calc(100dvh-4rem)] max-w-7xl space-y-2 overflow-y-auto rounded-t-lg border-t border-white/12 p-3 pb-4 text-sm font-semibold md:hidden">
            {mainPages.map(({ name, href }) => {
              const isActive = isCurrent(href);
              return (
                <Link
                  key={name}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`flex min-h-12 items-center rounded-md px-3 py-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                    isActive
                      ? "bg-white text-foreground"
                      : "text-white hover:underline hover:underline-offset-4"
                  }`}
                >
                  {name}
                </Link>
              );
            })}
          </nav>
        )}
      </header>
      {pathname !== "/contact" && !isOpen && <MobileContact key={pathname} />}
    </>
  );
}
