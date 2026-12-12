'use client'

import type { Project } from '@/types/projects'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { use, useEffect, useRef } from 'react'
import { browser, createPortal } from 'react-dom'
import { CgCodeSlash, CgWebsite } from 'react-icons/cg'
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
          <Divider />
          <div className='mb-2 flex gap-2 not-lg:flex-col'>
            <CarouselContainer>
              <Carousel id='carousel'>
                {project.screenshots.map((screenshot, index) => {
                  return (
                    <CarouselItem key={index}>
                      <ItemImage
                        $as={Image}
                        alt={project.title}
                        blurDataURL={project.placeholders[index]}
                        fill
                        placeholder='blur'
                        sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                        src={screenshot}
                      />
                    </CarouselItem>
                  )
                })}
              </Carousel>
            </CarouselContainer>
            <Description>{project.description}</Description>
          </div>
          <div className='flex items-center justify-center gap-2'>
            <Anchor href={project.demo} rel='noopener' target='_blank'>
              <CgWebsite />
            </Anchor>
            <Anchor href={project.repo} rel='noopener' target='_blank'>
              <CgCodeSlash />
            </Anchor>
          </div>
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
  duration-700
  ease-out
  fade-in
  open:backdrop:bg-background-content/30
  open:backdrop:backdrop-blur-xs
  open:motion-safe:animate-in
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
  p-2
  ring-1
  ring-foreground/10
`

const Title = tw.h2`
  line-clamp-2
  font-wellfleet
  text-2xl
  font-semibold
  text-sky-600
  uppercase
  dark:text-sky-400
`

const Divider = tw.hr`
  mb-2
  border-t
  border-foreground/30
`

const Description = tw.p`
  grow
  rounded-lg
  bg-background-content
  p-2
  text-sm
  leading-tight
  text-foreground/80
  ring-1
  ring-foreground/30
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
  w-full
  max-w-3xl
  shrink-0
  overflow-hidden
  rounded-lg
  bg-background-content
  ring-1
  ring-foreground/30
`

const Carousel = tw.ul`
  flex
  aspect-4/3
  w-full
  snap-x
  snap-mandatory
  overflow-x-scroll
  scroll-smooth
`

const CarouselItem = tw.li`
  relative
  shrink-0
  grow-0
  basis-full
  snap-center
  snap-always
`

const Anchor = tw.a`
  flex
  aspect-square
  w-20
  items-center
  justify-center
  rounded-xl
  bg-background-content
  font-wellfleet
  text-sky-600
  ring-1
  ring-foreground/30
  hover:bg-background
  dark:text-sky-400
  [&_svg]:size-3/4
`

const ItemImage = tw.img`
  object-cover
  object-center
  contrast-125
`
