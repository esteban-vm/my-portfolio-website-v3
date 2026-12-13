'use client'

import type { Project } from '@/types/projects'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { use, useEffect, useRef } from 'react'
import { browser, createPortal } from 'react-dom'
import { IoArrowBackSharp, IoCloseSharp } from 'react-icons/io5'
import { LuCodeXml, LuExternalLink } from 'react-icons/lu'
import tw from 'tailwind-styled-components'
import { MODAL_ROOT_ID } from '@/lib/constants'
import { ProjectCarousel } from './project-carousel'

export function ProjectModal({ project }: { project: Project }) {
  use(browser())

  const router = useRouter()
  const t = useTranslations('project_modal')
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()
  }, [])

  const { demo, description, repo, title, ...rest } = project

  return createPortal(
    <Dialog onClose={router.back} ref={dialogRef}>
      <Container>
        <Content>
          <Title>{title}</Title>
          <Middle>
            <ProjectCarousel title={title} {...rest} />
            <Description id='description'>{description}</Description>
          </Middle>
          <Bottom>
            <LinkButton $as='a' href={demo} rel='noopener' target='_blank' title={t('demo_link')}>
              <LuExternalLink />
            </LinkButton>
            <LinkButton $as='a' href={repo} rel='noopener' target='_blank' title={t('repo_link')}>
              <LuCodeXml />
            </LinkButton>
          </Bottom>
        </Content>
        <Form method='dialog'>
          <CloseButton title={t('close_button')} type='submit'>
            <IoCloseSharp className='not-lg:hidden' />
            <IoArrowBackSharp className='lg:hidden' />
          </CloseButton>
        </Form>
      </Container>
    </Dialog>,
    document.getElementById(MODAL_ROOT_ID)!
  )
}

const Dialog = tw.dialog`
  top-1/2
  left-1/2
  h-full
  max-h-[calc(100dvh-(--spacing(4)))]
  w-[calc(100%-(--spacing(4)))]
  max-w-6xl
  -translate-1/2
  rounded-2xl
  border
  border-foreground/10
  bg-background-content
  p-2
  duration-700
  ease-out
  fade-in
  open:backdrop:bg-background-content/30
  open:backdrop:backdrop-blur-xs
  open:motion-safe:animate-in
`

const Container = tw.div`
  flex
  size-full
  flex-col
  gap-2
  text-foreground
  lg:flex-col-reverse
`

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

const Form = tw.form`
  shrink-0
  self-center
  lg:self-end
`

const BaseButton = tw.button`
  flex
  size-12
  items-center
  justify-center
  rounded-lg
  ring-1
`

const LinkButton = tw(BaseButton)`
  bg-background-content
  text-sky-600
  ring-foreground/30
  hover:bg-background
  dark:text-sky-400
  [&_svg]:size-3/4
`

const CloseButton = tw(BaseButton)`
  cursor-pointer
  bg-background
  ring-foreground/10
  hover:bg-background-content
  [&_svg]:size-3/5
`
