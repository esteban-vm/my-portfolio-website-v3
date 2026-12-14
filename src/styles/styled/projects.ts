import tw from 'tailwind-styled-components'

export const Title = tw.h2`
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

export const Description = tw.p`
  rounded-lg
  text-sm
  leading-tight
  text-foreground/80
  ring-foreground/30
  md:bg-background-content
  md:p-2
  md:ring-1
`

export const Content = tw.div`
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

export const Middle = tw.div`
  flex
  gap-2
  not-md:flex-col
`

export const Bottom = tw.div`
  flex
  items-end
  justify-center
  gap-2
  not-md:grow
`
