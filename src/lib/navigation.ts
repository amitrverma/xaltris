const about = { name: "About", href: "/about" } as const;
const portfolio = { name: "Portfolio", href: "/portfolio" } as const;
const blog = { name: "Blog", href: "/blog" } as const;

export const workWithMe = { name: "Work With Me", invitation: "See ways to work together", href: "/about#working" } as const;

export const mainPages = [
  about,
  portfolio,
  workWithMe,
  { name: "AI & OI", href: "/ai-oi" },
  blog,
  { name: "Contact", href: "/contact" },
] as const;

export const footerPages = [
  { name: "Home", href: "/" },
  portfolio,
  about,
  blog,
] as const;
