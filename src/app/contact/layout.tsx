import { pages } from '@/lib/pages'
import { createPageMetadata } from "../../lib/site-metadata";

export const metadata = createPageMetadata(pages.contact);

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
