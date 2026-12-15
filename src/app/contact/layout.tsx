import { createPageMetadata } from "../../lib/site-metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Talk directly with Amit Verma about building, improving or maintaining your software.",
  path: "/contact",
  label: "Start a Conversation",
  socialTitle: "Let’s talk about your software.",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
