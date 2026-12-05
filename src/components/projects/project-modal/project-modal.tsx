'use client'

import type { Project } from '@/types/projects'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { use, useEffect, useRef, useState } from 'react'
import { browser, createPortal } from 'react-dom'
import { IoArrowBackSharp, IoCloseSharp } from 'react-icons/io5'
import tw from 'tailwind-styled-components'
import { MODAL_ROOT_ID } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function ProjectModal({ project }: { project: Project }) {
  use(browser())

  const router = useRouter()
  const t = useTranslations('project_modal')
  const [isLoading, setLoading] = useState(true)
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
          <Divider />
          <p className='text-sm leading-tight'>{project.description}</p>
          <CarouselContainer>
            <Carousel id='carousel'>
              {project.screenshots.map((screenshot, index) => {
                return (
                  <CarouselItem key={index}>
                    <Image
                      alt={project.title}
                      className={cn(
                        'object-cover object-center contrast-125 transition-[filter] duration-300 ease-in',
                        isLoading ? 'blur-sm' : 'blur-none'
                      )}
                      fill
                      onLoad={() => setLoading(false)}
                      src={screenshot}
                    />
                  </CarouselItem>
                )
              })}
            </Carousel>
          </CarouselContainer>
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

const Divider = tw.hr`
  mb-1.5
  border-t
  border-foreground/15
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

const CarouselContainer = tw.div`
  mx-auto
  max-w-4xl
  overflow-hidden
  rounded-lg
  border
  border-sky-600
  bg-sky-600
  dark:border-sky-400
  dark:bg-sky-400
`

const Carousel = tw.ul`
  flex
  aspect-video
  w-full
  snap-x
  snap-mandatory
  scrollbar-thumb-sky-600!
  scrollbar-track-sky-300
  overflow-x-scroll
  scroll-smooth
  dark:scrollbar-thumb-sky-400!
  dark:scrollbar-track-sky-100
`

const CarouselItem = tw.li`
  relative
  shrink-0
  grow-0
  basis-full
  snap-center
  snap-always
`
