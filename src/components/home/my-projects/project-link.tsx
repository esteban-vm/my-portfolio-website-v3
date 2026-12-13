import type { ProjectLink as ProjectLinkProps } from '@/types/projects'
import Link from 'next/link'
import { BsArrowsFullscreen } from 'react-icons/bs'
import tw from 'tailwind-styled-components'

export function ProjectLink({ description, slug, title }: ProjectLinkProps) {
  return (
    <Link href={`/projects/${slug}`} passHref scroll={false}>
      <Wrapper>
        <div className='h-full grow'>
          <Title style={{ counterIncrement: 'section' }}>{title}</Title>
          <Description style={{ textJustify: 'inter-word' }}>{description}</Description>
        </div>
        <Icon $as={BsArrowsFullscreen} />
      </Wrapper>
    </Link>
  )
}

const Wrapper = tw.div`
  flex
  h-1/3
  w-full
  snap-start
  scroll-m-0
  items-center
  justify-center
  gap-3
  bg-background
  px-3
  py-1
  hover:bg-background-content
  active:bg-background-content
`

const Title = tw.span`
  line-clamp-1
  font-wellfleet
  font-semibold
  text-sky-600
  uppercase
  before:content-[counter(section)_"._"]
  dark:text-sky-400
`

const Description = tw.p`
  line-clamp-2
  text-justify
  text-sm
  leading-4
  text-pretty
  text-foreground/80
`

const Icon = tw.svg`
  size-4
  shrink-0
  stroke-1
  text-teal-600
  dark:text-teal-400
`
