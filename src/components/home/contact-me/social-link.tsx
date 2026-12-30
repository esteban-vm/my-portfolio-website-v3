import type { IconType } from 'react-icons'
import { FaExternalLinkAlt } from 'react-icons/fa'
import tw from 'tailwind-styled-components'
import { cn } from '@/lib/styles'

interface SocialLinkProps {
  className: string
  href: string
  icon: IconType
  subtitle: string
  title: string
}

export function SocialLink({ className, href, icon: Icon, subtitle, title }: SocialLinkProps) {
  return (
    <Wrapper href={href} rel='noopener' target='_blank'>
      <Icon className={cn('size-8 shrink-0 rounded-sm dark:bg-white', className)} />
      <div className='grow'>
        <p className='text-sm font-bold'>{title}</p>
        <p className='line-clamp-1 text-xs text-current/60'>{subtitle}</p>
      </div>
      <FaExternalLinkAlt className='size-4 shrink-0 text-current/60' />
    </Wrapper>
  )
}

const Wrapper = tw.a`
  flex
  w-1/2
  items-center
  justify-center
  gap-1.5
  rounded-lg
  bg-background
  px-3
  py-2
  font-geist
  ring-1
  ring-foreground/10
  hover:bg-background-content
`
