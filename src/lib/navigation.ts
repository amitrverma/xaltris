const about = { name: "About", href: "/about" } as const;
const portfolio = { name: "Portfolio", href: "/portfolio" } as const;
const blog = { name: "Blog", href: "/blog" } as const;

export const mainPages = [
  about,
  portfolio,
  blog,
  { name: "Contact", href: "/contact" },
] as const;

export const footerPages = [
  { name: "Home", href: "/" },
  portfolio,
  about,
  blog,
] as const;
