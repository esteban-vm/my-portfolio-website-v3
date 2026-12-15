import { getTranslations } from 'next-intl/server'
import tw from 'tailwind-styled-components'
import { NAME } from '@/lib/constants'
import { GridCard } from '@/styles/styled/shared'

export async function AboutMe() {
  const t = await getTranslations('about_me')

  return (
    <GridCard className='items-start'>
      <Title>{NAME}</Title>
      <Subtitle>{t('subtitle')}</Subtitle>
      <About id='about-me'>
        {t.rich('about', {
          important: (chunks) => <span className='font-semibold'>{chunks}</span>,
          name: NAME.slice(0, NAME.indexOf(' ')),
        })}
      </About>
    </GridCard>
  )
}

const Title = tw.h2`
  font-wellfleet
  text-2xl
  font-bold
  uppercase
  lg:text-3xl
`

const Subtitle = tw.h3`
  mb-2
  line-clamp-1
  font-wellfleet
  text-lg
  text-foreground/80
  uppercase
  lg:text-xl
`

const About = tw.p`
  text-sm
  text-balance
  text-foreground/70
`
