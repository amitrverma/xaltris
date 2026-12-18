import Link from "next/link";
import { footerPages } from "../lib/navigation";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 site-footer px-5 py-8 text-sm md:px-6 md:py-12 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-5 border-b border-white/12 pb-6 md:grid-cols-[1fr_auto_auto] md:gap-8 md:pb-10">
          <div>
            <p className="font-display text-3xl font-extrabold leading-tight">Xaltris</p>
            <p className="mt-4 max-w-sm leading-7 text-white/78">
              An AI-native, one-person software engineering team.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5">
            {footerPages.map(({ name, href }) => (
              <Link key={href} href={href} className="inline-flex min-h-11 items-center hover:underline">
                {name}
              </Link>
            ))}
            <Link href="/for-good" className="inline-flex min-h-11 items-center hover:underline">For Good</Link>
          </nav>
          <Link href="/contact" className="inline-flex min-h-11 items-center justify-self-start rounded-md bg-[#a53f43] px-5 font-semibold text-white hover:bg-[#8f3438]">
            Contact Amit
          </Link>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-white sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Xaltris Technologies.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/profile" className="hover:text-white">Company profile</Link>
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
            <a href="mailto:hello@xaltris.com" className="hover:text-white">Email</a>
            <a href="https://www.linkedin.com/in/amitrverma/" target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
