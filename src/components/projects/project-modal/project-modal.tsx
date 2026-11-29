'use client'

import type { Project } from '@/types/projects'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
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
          <h2 className='truncate font-bold text-xl uppercase'>{project.title}</h2>
          <hr className='mb-1.5 border-foreground/15 border-t' />
          <p>{project.description}</p>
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

const Dialog = tw.dialog`-translate-1/2 top-1/2 left-1/2 h-full max-h-[calc(100dvh-(--spacing(4)))] w-[calc(100%-(--spacing(4)))] max-w-6xl rounded-2xl border border-foreground/30 bg-transparent p-2 backdrop-blur-sm backdrop:bg-background/75`
const Content = tw.div`flex size-full flex-col gap-2 text-foreground lg:flex-col-reverse`
const Details = tw.div`fade-in grow overflow-y-auto rounded-xl border border-foreground/15 bg-background fill-mode-forwards px-3 py-1.5 duration-1000 motion-safe:animate-in`
const Form = tw.form`shrink-0 self-center lg:self-end`
const Button = tw.button`flex size-12 cursor-pointer items-center justify-center rounded-lg border border-foreground/30 bg-background hover:bg-background-content [&_svg]:size-3/5`
