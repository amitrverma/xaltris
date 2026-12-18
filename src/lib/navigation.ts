const sharedPages = [
  { name: "About", href: "/about" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
] as const;

export const mainPages = [...sharedPages, { name: "Contact", href: "/contact" }] as const;
export const footerPages = [{ name: "Home", href: "/" }, ...sharedPages] as const;
