"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import MobileContact from "./MobileContact";

const navItems = [
  { name: "How I Work", href: "/how-i-help" },
  { name: "Work", href: "/portfolio" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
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

  const isHowIHelpDetail =
    pathname === "/vibe-to-viable" ||
    pathname === "/fractional-cto";

  return (
    <>
      <header ref={header} className="fixed top-0 z-50 w-full border-b border-white/12 bg-masthead px-4 text-white shadow-[0_14px_40px_-28px_rgba(0,0,0,0.8)] transition-colors duration-300 sm:px-8">
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between">
          {/* Logo + Brand */}
          <Link
            href="/"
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
          <nav className="hidden items-center gap-1 rounded-full border border-white/12 bg-studio p-1 text-sm font-semibold md:flex">
            {navItems.map(({ name, href }) => {
              const isActive = pathname === href || Boolean(pathname?.startsWith(`${href}/`)) || (href === "/how-i-help" && isHowIHelpDetail);
              return (
                <Link
                  key={name}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 transition-all duration-200 ${
                    isActive
                      ? "bg-white text-[#183a34] shadow-[0_10px_26px_-18px_rgba(0,0,0,0.55)]"
                      : "text-white hover:underline hover:underline-offset-4"
                  }`}
                >
                  {name}
                </Link>
              );
            })}
            <Link
              href="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
              className="ml-1 inline-flex items-center gap-2 rounded-full bg-[#f7f2ea] px-4 py-2 text-[#183a34] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              Let&apos;s talk
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>

          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            onClick={() => setIsOpen(false)}
            className="ml-auto mr-2 flex min-h-11 items-center gap-1 rounded-full bg-[#f7f2ea] px-3 text-sm font-semibold text-[#183a34] md:hidden"
          >
            Let’s talk <ArrowRight size={16} aria-hidden="true" />
          </Link>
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
          <nav id="mobile-navigation" aria-label="Main" className="mx-auto max-h-[calc(100dvh-4rem)] max-w-7xl space-y-2 overflow-y-auto rounded-t-lg border-t border-white/12 bg-studio p-3 pb-4 text-sm font-semibold md:hidden">
            {navItems.map(({ name, href }) => {
              const isActive = pathname === href || Boolean(pathname?.startsWith(`${href}/`)) || (href === "/how-i-help" && isHowIHelpDetail);
              return (
                <Link
                  key={name}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`flex min-h-12 items-center rounded-md px-3 py-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                    isActive
                      ? "bg-white text-[#183a34]"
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
