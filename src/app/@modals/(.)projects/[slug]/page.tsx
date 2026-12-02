import type { ProjectPageProps } from '@/app/projects/[slug]/page'
import { notFound } from 'next/navigation'
import { ProjectModal } from '@/components/projects'
import { PROJECTS } from '@/lib/constants'

export { generateMetadata } from '@/app/projects/[slug]/page'

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }))
}

export default async function ProjectModalPage({ params }: ProjectPageProps) {
  const { slug } = await params

  const project = PROJECTS.find((p) => p.slug === slug)
  if (!project) notFound()

  return <ProjectModal project={project} />
}
