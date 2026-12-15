'use client'

import type { Project } from '@/types/projects'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { use, useEffect, useRef } from 'react'
import { browser, createPortal } from 'react-dom'
import { IoArrowBackSharp, IoCloseSharp } from 'react-icons/io5'
import { LuCodeXml, LuExternalLink } from 'react-icons/lu'
import tw from 'tailwind-styled-components'
import { MODAL_ROOT_ID, PROJECT_DESC_ID } from '@/lib/constants'
import * as $ from '@/styles/styled/projects'
import { SquareLink } from '@/styles/styled/shared'
import { ProjectCarousel } from '../project-carousel'

export function ProjectModal({ project }: { project: Project }) {
  use(browser())

  const router = useRouter()
  const t = useTranslations('project')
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
        <$.Content>
          <$.Title>{title}</$.Title>
          <$.Middle>
            <ProjectCarousel title={title} {...rest} />
            <$.Description id={PROJECT_DESC_ID}>{description}</$.Description>
          </$.Middle>
          <$.Bottom>
            <SquareLink href={demo} rel='noopener' target='_blank' title={t('demo_link')}>
              <LuExternalLink />
            </SquareLink>
            <SquareLink href={repo} rel='noopener' target='_blank' title={t('repo_link')}>
              <LuCodeXml />
            </SquareLink>
          </$.Bottom>
        </$.Content>
        <Form method='dialog'>
          <CloseButton $as='button' className='text-foreground/80!' title={t('home_link')} type='submit'>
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

const Form = tw.form`
  shrink-0
  self-center
  lg:self-end
`

const CloseButton = tw(SquareLink)`
  cursor-pointer
  bg-background
  ring-foreground/10
  hover:bg-background-content
`
