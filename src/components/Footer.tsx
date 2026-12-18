import Link from "next/link";

const footerGroups = [
  {
    title: "Explore",
    links: [
      ["How I Work", "/how-i-help"],
      ["Company profile", "/profile"],
      ["Fractional CTO", "/fractional-cto"],
      ["Vibe to Viable", "/vibe-to-viable"],
      ["Projects", "/portfolio"],
    ],
  },
  {
    title: "Xaltris",
    links: [
      ["About", "/about"],
      ["Blog", "/blog"],
      ["For Good", "/for-good"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-studio px-5 py-8 text-sm md:px-6 md:py-12 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:gap-10 border-b border-white/12 pb-6 md:pb-10 md:grid-cols-[1.4fr_0.7fr_0.7fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <p className="font-display text-3xl font-extrabold leading-tight">Xaltris</p>
            <p className="mt-4 max-w-sm leading-7 text-white/78">
              An AI-native, one-person software engineering team.
            </p>
          </div>
          {footerGroups.map((group) => (
            <div key={group.title}>
              <p className="type-meta text-[#d9bf69]">{group.title}</p>
              <ul className="mt-2 md:mt-4 md:space-y-2.5">
                {group.links.map(([label, href]) => (
                  <li key={href}>
                    <Link className="inline-flex min-h-11 items-center text-white md:min-h-0 md:text-white/78 transition-colors hover:text-white" href={href}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 md:col-span-1">
            <p className="type-meta text-[#d9bf69]">Start a conversation</p>
            <p className="mt-4 leading-7 text-white/78">What would you like to build, improve or keep running?</p>
            <Link href="/contact" className="mt-5 inline-flex rounded-md bg-[#a53f43] px-5 py-2.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#8f3438]">
              Talk to Amit
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-white sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Xaltris Technologies.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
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
