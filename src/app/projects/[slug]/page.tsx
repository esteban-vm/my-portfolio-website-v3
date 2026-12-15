import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LuCodeXml, LuExternalLink, LuHouse } from 'react-icons/lu'
import { getProjectBySlug } from '@/actions'
import { ProjectCarousel } from '@/components/projects'
import { PROJECT_DESC_ID } from '@/lib/constants'
import * as $ from '@/styles/styled/projects'
import { SquareLink } from '@/styles/styled/shared'

export type ProjectPageProps = PageProps<'/projects/[slug]'>

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const { data: project } = await getProjectBySlug({ slug })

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

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const { data: project } = await getProjectBySlug({ slug })

  if (!project) notFound()

  const t = await getTranslations('project')
  const { demo, description, repo, title, ...rest } = project

  return (
    <div className='flex w-full grow'>
      <$.Content>
        <$.Title>{title}</$.Title>
        <$.Middle>
          <ProjectCarousel title={title} {...rest} />
          <$.Description id={PROJECT_DESC_ID}>{description}</$.Description>
        </$.Middle>
        <$.Bottom>
          <SquareLink $as={Link} href='/' title={t('home_link')}>
            <LuHouse />
          </SquareLink>
          <SquareLink href={demo} rel='noopener' target='_blank' title={t('demo_link')}>
            <LuExternalLink />
          </SquareLink>
          <SquareLink href={repo} rel='noopener' target='_blank' title={t('repo_link')}>
            <LuCodeXml />
          </SquareLink>
        </$.Bottom>
      </$.Content>
    </div>
  )
}
