import { notFound, permanentRedirect } from 'next/navigation'
import { projects } from '@/lib/products'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ id }) => ({ slug: id }))
}

export default async function LegacyCaseStudy({ params }: Props) {
  const { slug } = await params
  const project = projects.find(({ id }) => id === slug)
  if (!project) notFound()
  permanentRedirect('/portfolio#' + (project.id === 'corporate-longitudinal' ? 'featured-foundation' : project.id))
}
