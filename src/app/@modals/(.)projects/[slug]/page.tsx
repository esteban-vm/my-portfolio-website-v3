import type { ProjectPageProps } from '@/app/projects/[slug]/page'
import { notFound } from 'next/navigation'
import { getProjectBySlug } from '@/actions'
import { ProjectModal } from '@/components/projects'

export { generateMetadata } from '@/app/projects/[slug]/page'

export default async function ProjectModalPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const { data: project } = await getProjectBySlug({ slug })

  if (!project) notFound()

  return <ProjectModal project={project} />
}
