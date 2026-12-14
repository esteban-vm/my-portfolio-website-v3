import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LuCodeXml, LuExternalLink, LuHouse } from 'react-icons/lu'
import tw from 'tailwind-styled-components'
import { getProjectBySlug } from '@/actions'
import { ProjectCarousel } from '@/components/projects'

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

  const t = await getTranslations('project_modal')
  const { demo, description, repo, title, ...rest } = project

  return (
    <div className='flex w-full grow'>
      <Content>
        <Title>{title}</Title>
        <Middle>
          <ProjectCarousel title={title} {...rest} />
          <Description id='description'>{description}</Description>
        </Middle>
        <Bottom>
          <StyledLink $as={Link} href='/' title={t('close_button')}>
            <LuHouse />
          </StyledLink>
          <StyledLink href={demo} rel='noopener' target='_blank' title={t('demo_link')}>
            <LuExternalLink />
          </StyledLink>
          <StyledLink href={repo} rel='noopener' target='_blank' title={t('repo_link')}>
            <LuCodeXml />
          </StyledLink>
        </Bottom>
      </Content>
    </div>
  )
}

const Content = tw.div`
  flex
  grow
  flex-col
  gap-2
  overflow-y-auto
  rounded-xl
  bg-background
  p-2
  pt-1
  ring-1
  ring-foreground/10
`

const Title = tw.h2`
  line-clamp-2
  shrink-0
  border-b
  border-foreground/30
  font-wellfleet
  text-xl
  font-semibold
  text-sky-600
  uppercase
  md:text-2xl
  dark:text-sky-400
`

const Middle = tw.div`
  flex
  gap-2
  not-md:flex-col
`

const Description = tw.p`
  rounded-lg
  text-sm
  leading-tight
  text-foreground/80
  ring-foreground/30
  md:bg-background-content
  md:p-2
  md:ring-1
`

const Bottom = tw.div`
  flex
  items-end
  justify-center
  gap-2
  not-md:grow
`

const StyledLink = tw.a`
  flex
  size-12
  items-center
  justify-center
  rounded-lg
  bg-background-content
  text-sky-600
  ring-1
  ring-foreground/30
  hover:bg-background
  dark:text-sky-400
  [&_svg]:size-3/4
`
