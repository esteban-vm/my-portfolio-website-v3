'use client'

import type { Project } from '@/types/projects'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { use, useEffect, useRef } from 'react'
import { browser, createPortal } from 'react-dom'
import { IoArrowBackSharp, IoCloseSharp } from 'react-icons/io5'
import tw from 'tailwind-styled-components'
import { MODAL_ROOT_ID } from '@/lib/constants'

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

  return createPortal(
    <Dialog onClose={router.back} ref={dialogRef}>
      <Content>
        <Details>
          <Title>{project.title}</Title>
          <hr className='mb-1.5 border-t border-foreground/15' />
          <p className='text-sm leading-tight'>{project.description}</p>
        </Details>
        <Form method='dialog'>
          <Button title={t('close_button')} type='submit'>
            <IoCloseSharp className='not-lg:hidden' />
            <IoArrowBackSharp className='lg:hidden' />
          </Button>
        </Form>
      </Content>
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
  backdrop:bg-background-content/30
  backdrop:backdrop-blur-xs
`

const Content = tw.div`
  flex
  size-full
  flex-col
  gap-2
  text-foreground
  lg:flex-col-reverse
`

const Details = tw.div`
  grow
  overflow-y-auto
  rounded-xl
  bg-background
  px-3
  py-1.5
  ring-1
  ring-foreground/10
  **:duration-1000
  **:fill-mode-forwards
  **:fade-in
  **:motion-safe:animate-in
`

const Title = tw.h2`
  truncate
  font-wellfleet
  text-xl
  font-semibold
  text-sky-600
  uppercase
  dark:text-sky-400
`

const Form = tw.form`
  shrink-0
  self-center
  lg:self-end
`

const Button = tw.button`
  flex
  size-12
  cursor-pointer
  items-center
  justify-center
  rounded-lg
  bg-background
  ring-1
  ring-foreground/10
  hover:bg-background-content
  [&_svg]:size-3/5
`
