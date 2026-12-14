'use client'

import type { Project } from '@/types/projects'
import Image from 'next/image'
import tw from 'tailwind-styled-components'

type ProjectCarouselProps = Pick<Project, 'placeholders' | 'screenshots' | 'title'>

export function ProjectCarousel({ placeholders, screenshots, title }: ProjectCarouselProps) {
  return (
    <Wrapper>
      <Carousel id='carousel'>
        {screenshots.map((screenshot, index) => {
          return (
            <CarouselItem key={index}>
              <ItemImage
                $as={Image}
                alt={title}
                blurDataURL={placeholders[index]}
                fill
                placeholder='blur'
                sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
                src={screenshot}
              />
            </CarouselItem>
          )
        })}
      </Carousel>
    </Wrapper>
  )
}

const Wrapper = tw.div`
  w-full
  max-w-full
  shrink-0
  overflow-hidden
  rounded-lg
  bg-background-content
  ring-1
  ring-foreground/30
  md:max-w-lg
  lg:max-w-2xl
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

const ItemImage = tw.img`
  object-cover
  object-center
  contrast-125
`
