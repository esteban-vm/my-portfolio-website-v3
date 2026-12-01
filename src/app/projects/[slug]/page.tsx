import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { PROJECTS } from '@/lib/constants'

export const instant = false

export type ProjectPageProps = PageProps<'/projects/[slug]'>

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = PROJECTS.find((p) => p.slug === slug)

  if (!project) {
    const t = await getTranslations('my_projects')

    return {
      title: t('not_found'),
    }
  }

  return {
    title: project.title,
  }
}

export async function generateStaticParams() {
  return PROJECTS.slice(0, 3).map((project) => ({ slug: project.slug }))
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params

  const project = PROJECTS.find((p) => p.slug === slug)
  if (!project) notFound()

  return (
    <div className='border border-foreground/30'>
      <h2>ProjectPage</h2>
      <p>{project.title}</p>
    </div>
  )
}
